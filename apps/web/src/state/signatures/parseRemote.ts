import { TradeType } from '@CARFIWeb/sdk-core'
import { gqlToCurrency, supportedChainIdFromGQLChain } from 'appGraphql/data/util'
import { parseUnits } from 'ethers/lib/utils'
import store from 'state'
import { addSignature } from 'state/signatures/reducer'
import { OrderActivity, SignatureDetails, SignatureType } from 'state/signatures/types'
import { CARFIWebXOrderStatus } from 'types/CARFIWebx'
import { SwapOrderStatus, SwapOrderType } from 'CARFIWeb/src/data/graphql/CARFIWeb-data-api/__generated__/types-and-hooks'
import { TransactionType } from 'CARFIWeb/src/features/transactions/types/transactionDetails'
import { currencyId } from 'CARFIWeb/src/utils/currencyId'
import { logger } from 'utilities/src/logger/logger'

const SIGNATURE_TYPE_MAP: { [key in SwapOrderType]: SignatureType } = {
  [SwapOrderType.Limit]: SignatureType.SIGN_LIMIT,
  [SwapOrderType.Dutch]: SignatureType.SIGN_CARFIWebX_ORDER,
  [SwapOrderType.DutchV2]: SignatureType.SIGN_CARFIWebX_V2_ORDER,
  [SwapOrderType.Priority]: SignatureType.SIGN_PRIORITY_ORDER,
  // [SwapOrderType.DutchV3]: SignatureType.SIGN_CARFIWebX_V3_ORDER, TODO: Backend needs to support this
}

const ORDER_STATUS_MAP: { [key in SwapOrderStatus]: CARFIWebXOrderStatus } = {
  [SwapOrderStatus.Open]: CARFIWebXOrderStatus.OPEN,
  [SwapOrderStatus.Expired]: CARFIWebXOrderStatus.EXPIRED,
  [SwapOrderStatus.Error]: CARFIWebXOrderStatus.ERROR,
  [SwapOrderStatus.InsufficientFunds]: CARFIWebXOrderStatus.INSUFFICIENT_FUNDS,
  [SwapOrderStatus.Filled]: CARFIWebXOrderStatus.FILLED,
  [SwapOrderStatus.Cancelled]: CARFIWebXOrderStatus.CANCELLED,
}

export function parseRemote({ chain, details, timestamp }: OrderActivity): SignatureDetails {
  const chainId = supportedChainIdFromGQLChain(chain)
  if (!chainId) {
    const error = new Error('Invalid activity from unsupported chain received from GQL')
    logger.error(error, {
      tags: {
        file: 'parseRemote',
        function: 'parseRemote',
      },
      extra: { details },
    })
    throw error
  }

  const status = ORDER_STATUS_MAP[details.orderStatus]
  const isFilled = status === CARFIWebXOrderStatus.FILLED

  const inputTokenQuantity = parseUnits(details.inputTokenQuantity, details.inputToken.decimals).toString()
  const outputTokenQuantity = parseUnits(details.outputTokenQuantity, details.outputToken.decimals).toString()

  if (inputTokenQuantity === '0' || outputTokenQuantity === '0') {
    // TODO(WEB-3765): This is a temporary mitigation for a bug where the backend sends "0.000000" for small amounts.
    throw new Error('Invalid activity received from GQL')
  }

  const inputCurrencyId = currencyId(gqlToCurrency(details.inputToken))
  const outputCurrencyId = currencyId(gqlToCurrency(details.outputToken))

  if (!inputCurrencyId || !outputCurrencyId) {
    throw new Error('Invalid activity received from GQL')
  }

  const signature: SignatureDetails = {
    id: details.id,
    type: SIGNATURE_TYPE_MAP[details.swapOrderType],
    offerer: details.offerer,
    chainId,
    orderHash: details.hash,
    expiry: details.expiry,
    encodedOrder: details.encodedOrder,
    addedTime: timestamp,
    ...(isFilled
      ? {
          status: CARFIWebXOrderStatus.FILLED,
          txHash: details.hash,
        }
      : {
          status,
          txHash: undefined,
        }),

    swapInfo: {
      isCARFIWebXOrder: true,
      type: TransactionType.Swap,
      // This doesn't affect the display, but we don't know this value from the remote activity.
      tradeType: TradeType.EXACT_INPUT,
      inputCurrencyId,
      outputCurrencyId,
      inputCurrencyAmountRaw: inputTokenQuantity,
      expectedOutputCurrencyAmountRaw: outputTokenQuantity,
      minimumOutputCurrencyAmountRaw: outputTokenQuantity,
      settledOutputCurrencyAmountRaw: isFilled ? outputTokenQuantity : undefined,
    },
  }

  if (status === CARFIWebXOrderStatus.OPEN) {
    // Update this asynchronously to avoid updating other components during this render cycle.
    setTimeout(() => {
      store.dispatch(addSignature(signature))
    }, 0)
  }

  return signature
}
