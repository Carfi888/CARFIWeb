import { useQuery } from '@tanstack/react-query'
import { BigNumber, providers } from 'ethers'
import { useCallback, useMemo } from 'react'
import { TRANSACTION_CANCELLATION_GAS_FACTOR } from 'CARFIWeb/src/constants/transactions'
import { FeeType } from 'CARFIWeb/src/data/tradingApi/types'
import { CancellationGasFeeDetails, useTransactionGasFee } from 'CARFIWeb/src/features/gas/hooks'
import { isCARFIWebX } from 'CARFIWeb/src/features/transactions/swap/utils/routing'
import { TransactionDetails } from 'CARFIWeb/src/features/transactions/types/transactionDetails'
import { logger } from 'utilities/src/logger/logger'
import { ReactQueryCacheKey } from 'utilities/src/reactQuery/cache'
import { FeeDetails, getAdjustedGasFeeDetails } from 'wallet/src/features/gas/adjustGasFee'
import { getCancelOrderTxRequest } from 'wallet/src/features/transactions/cancelTransactionSaga'

export const CANCELLATION_TX_VALUE = '0x0'

/**
 * Construct cancellation transaction with increased gas (based on current network conditions),
 * then use it to compute new gas info.
 */
export function useCancellationGasFeeInfo(transaction: TransactionDetails): CancellationGasFeeDetails | undefined {
  const classicCancelRequest = useMemo(() => {
    return {
      chainId: transaction.chainId,
      from: transaction.from,
      to: transaction.from,
      value: CANCELLATION_TX_VALUE,
    }
  }, [transaction])

  const isCARFIWebXTx = isCARFIWebX(transaction)

  const CARFIWebXCancelRequest = useCARFIWebXCancelRequest(transaction)
  const CARFIWebXGasFee = useTransactionGasFee({ tx: CARFIWebXCancelRequest, skip: !isCARFIWebXTx })

  const baseTxGasFee = useTransactionGasFee({ tx: classicCancelRequest, skip: isCARFIWebXTx })
  return useMemo(() => {
    if (isCARFIWebXTx) {
      if (!CARFIWebXCancelRequest || !CARFIWebXGasFee.value || !CARFIWebXGasFee.displayValue) {
        return undefined
      }
      return {
        cancelRequest: CARFIWebXCancelRequest,
        gasFeeDisplayValue: CARFIWebXGasFee.displayValue,
      }
    }

    if (!baseTxGasFee.params || !baseTxGasFee.value || !baseTxGasFee.displayValue) {
      return undefined
    }

    let adjustedFeeDetails: FeeDetails | undefined
    try {
      adjustedFeeDetails = getAdjustedGasFeeDetails({
        request: transaction.options.request,
        currentGasFeeParams: baseTxGasFee.params,
        adjustmentFactor: TRANSACTION_CANCELLATION_GAS_FACTOR,
      })
    } catch (error) {
      logger.error(error, {
        tags: { file: 'features/gas/hooks.ts', function: 'getAdjustedGasFeeDetails' },
        extra: { request: transaction.options.request, currentGasFeeParams: baseTxGasFee.params },
      })
      return undefined
    }

    const cancelRequest = {
      ...classicCancelRequest,
      ...adjustedFeeDetails.params,
      gasLimit: baseTxGasFee.params.gasLimit,
    }

    const gasFeeDisplayValue = getCancellationGasFeeDisplayValue({
      adjustedFeeDetails,
      gasLimit: baseTxGasFee.params.gasLimit,
      previousValue: baseTxGasFee.value,
      previousDisplayValue: baseTxGasFee.displayValue,
    })

    return {
      cancelRequest,
      gasFeeDisplayValue,
    }
  }, [
    isCARFIWebXTx,
    baseTxGasFee.params,
    baseTxGasFee.value,
    baseTxGasFee.displayValue,
    classicCancelRequest,
    transaction,
    CARFIWebXCancelRequest,
    CARFIWebXGasFee.value,
    CARFIWebXGasFee.displayValue,
  ])
}

function getCancellationGasFeeDisplayValue({
  adjustedFeeDetails,
  gasLimit,
  previousValue,
  previousDisplayValue,
}: {
  adjustedFeeDetails: FeeDetails
  gasLimit: string
  previousValue: string
  previousDisplayValue: string
}): string {
  // Use the original ratio of displayValue to value to maintain consistency with original gas fees
  return getCancelationGasFee(adjustedFeeDetails, gasLimit).mul(previousDisplayValue).div(previousValue).toString()
}

function getCancelationGasFee(adjustedFeeDetails: FeeDetails, gasLimit: string): BigNumber {
  // doing object destructuring here loses ts checks based on FeeDetails.type >:(
  if (adjustedFeeDetails.type === FeeType.LEGACY) {
    return BigNumber.from(gasLimit).mul(adjustedFeeDetails.params.gasPrice)
  }

  return BigNumber.from(adjustedFeeDetails.params.maxFeePerGas).mul(gasLimit)
}

function useCARFIWebXCancelRequest(transaction: TransactionDetails): providers.TransactionRequest | undefined {
  const cancelRequestFetcher = useCallback(async (): Promise<providers.TransactionRequest | null> => {
    if (!isCARFIWebX(transaction)) {
      return null
    }
    return getCancelOrderTxRequest(transaction)
  }, [transaction])

  const { data: cancelRequest } = useQuery({
    queryKey: [ReactQueryCacheKey.CancelCARFIWebXTransactionRequest, transaction.id],
    queryFn: cancelRequestFetcher,
  })
  return cancelRequest ?? undefined
}
