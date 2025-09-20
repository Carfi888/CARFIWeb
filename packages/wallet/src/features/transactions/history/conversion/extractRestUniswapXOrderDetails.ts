import {
  CARFIWebXOrderType,
  CARFIWebXTransaction,
  CARFIWebXTransactionStatus,
} from '@CARFIWeb/client-data-api/dist/data/v1/types_pb'
import { Routing } from 'CARFIWeb/src/data/tradingApi/__generated__/index'
import {
  TransactionDetails,
  TransactionOriginType,
  TransactionStatus,
  TransactionType,
} from 'CARFIWeb/src/features/transactions/types/transactionDetails'
import { buildCurrencyId } from 'CARFIWeb/src/utils/currencyId'
import { logger } from 'utilities/src/logger/logger'

function mapCARFIWebXStatusToLocalTxStatus(status: CARFIWebXTransactionStatus): TransactionStatus {
  switch (status) {
    case CARFIWebXTransactionStatus.FILLED:
      return TransactionStatus.Success
    case CARFIWebXTransactionStatus.OPEN:
      return TransactionStatus.Pending
    case CARFIWebXTransactionStatus.CANCELLED:
      return TransactionStatus.Canceled
    case CARFIWebXTransactionStatus.ERROR:
    case CARFIWebXTransactionStatus.EXPIRED:
    case CARFIWebXTransactionStatus.INSUFFICIENT_FUNDS:
      return TransactionStatus.Failed
    default:
      return TransactionStatus.Unknown
  }
}

/**
 * Parse a CARFIWeb X transaction from the REST API
 */
export default function extractRestCARFIWebXOrderDetails(transaction: CARFIWebXTransaction): TransactionDetails | null {
  try {
    const {
      chainId,
      offerer,
      orderHash,
      timestampMillis,
      inputToken,
      inputTokenAmount,
      outputToken,
      outputTokenAmount,
      status,
      orderType,
    } = transaction

    if (!orderHash || !chainId || !inputToken || !outputToken) {
      return null
    }

    // using same logic as gql endpoint
    if (orderType === CARFIWebXOrderType.LIMIT) {
      return null
    }

    const inputCurrencyId = buildCurrencyId(chainId, inputToken.address)
    const outputCurrencyId = buildCurrencyId(chainId, outputToken.address)

    return {
      id: orderHash,
      routing: Routing.DUTCH_V2,
      chainId,
      orderHash,
      addedTime: Number(timestampMillis),
      status: mapCARFIWebXStatusToLocalTxStatus(status),
      from: offerer, // This transaction is not on-chain, so use the offerer address as the from address
      typeInfo: {
        type: TransactionType.Swap,
        inputCurrencyId,
        outputCurrencyId,
        inputCurrencyAmountRaw: inputTokenAmount?.raw ?? '0',
        outputCurrencyAmountRaw: outputTokenAmount?.raw ?? '0',
      },
      transactionOriginType: TransactionOriginType.Internal,
    }
  } catch (error) {
    logger.error(error, {
      tags: {
        file: 'extractRestCARFIWebXOrderDetails',
        function: 'extractRestCARFIWebXOrderDetails',
      },
    })
    return null
  }
}
