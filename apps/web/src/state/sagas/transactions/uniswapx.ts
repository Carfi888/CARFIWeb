import { popupRegistry } from 'components/Popups/registry'
import { PopupType } from 'components/Popups/types'
import { formatSwapSignedAnalyticsEventProperties } from 'lib/utils/analytics'
import {
  addTransactionBreadcrumb,
  getSwapTransactionInfo,
  handleSignatureStep,
  HandleSignatureStepParams,
} from 'state/sagas/transactions/utils'
import { addSignature } from 'state/signatures/reducer'
import { SignatureType, UnfilledCARFIWebXOrderDetails } from 'state/signatures/types'
import { call, put } from 'typed-redux-saga'
import { CARFIWebXOrderStatus } from 'types/CARFIWebx'
import { submitOrder } from 'CARFIWeb/src/data/apiClients/tradingApi/TradingApiClient'
import { Routing } from 'CARFIWeb/src/data/tradingApi/__generated__'
import { UniverseChainId } from 'CARFIWeb/src/features/chains/types'
import { InterfaceEventName, SwapEventName } from 'CARFIWeb/src/features/telemetry/constants'
import { sendAnalyticsEvent } from 'CARFIWeb/src/features/telemetry/send'
import { SwapTradeBaseProperties } from 'CARFIWeb/src/features/telemetry/types'
import { HandledTransactionInterrupt } from 'CARFIWeb/src/features/transactions/errors'
import { CARFIWebXSignatureStep } from 'CARFIWeb/src/features/transactions/swap/steps/signOrder'
import { CARFIWebXTrade } from 'CARFIWeb/src/features/transactions/swap/types/trade'
import { slippageToleranceToPercent } from 'CARFIWeb/src/features/transactions/swap/utils/format'

interface HandleCARFIWebXSignatureStepParams extends HandleSignatureStepParams<CARFIWebXSignatureStep> {
  trade: CARFIWebXTrade
  analytics: SwapTradeBaseProperties
}
export function* handleCARFIWebXSignatureStep(params: HandleCARFIWebXSignatureStepParams) {
  const { analytics, step, trade } = params
  const { quote, routing } = trade.quote
  const orderHash = quote.orderId
  const chainId = trade.inputAmount.currency.chainId
  const signatureDetails = getCARFIWebXSignatureInfo({ step, trade, chainId, routing })

  const analyticsParams: Parameters<typeof formatSwapSignedAnalyticsEventProperties>[0] = {
    trade,
    allowedSlippage: slippageToleranceToPercent(trade.slippageTolerance),
    fiatValues: {
      amountIn: analytics.token_in_amount_usd,
      amountOut: analytics.token_out_amount_usd,
      feeUsd: analytics.fee_usd,
    },
    portfolioBalanceUsd: analytics.total_balances_usd,
    trace: { ...analytics },
  }

  sendAnalyticsEvent(
    InterfaceEventName.CARFIWebXSignatureRequested,
    formatSwapSignedAnalyticsEventProperties(analyticsParams),
  )

  const signature = yield* call(handleSignatureStep, params)

  if (Date.now() / 1000 > step.deadline) {
    throw new HandledTransactionInterrupt('User signed after deadline')
  }

  addTransactionBreadcrumb({ step, data: { routing, ...signatureDetails.swapInfo }, status: 'in progress' })
  sendAnalyticsEvent(
    SwapEventName.SwapSigned,
    formatSwapSignedAnalyticsEventProperties({
      trade,
      allowedSlippage: slippageToleranceToPercent(trade.slippageTolerance),
      fiatValues: {
        amountIn: analytics.token_in_amount_usd,
        amountOut: analytics.token_out_amount_usd,
        feeUsd: analytics.fee_usd,
      },
      portfolioBalanceUsd: analytics.total_balances_usd,
      trace: { ...analytics },
    }),
  )

  try {
    yield* call(submitOrder, { signature, quote, routing })
  } catch (error) {
    sendAnalyticsEvent(InterfaceEventName.CARFIWebXOrderPostError, {
      ...formatSwapSignedAnalyticsEventProperties(analyticsParams),
      detail: error.message,
    })
    throw error
  }

  sendAnalyticsEvent(
    InterfaceEventName.CARFIWebXOrderSubmitted,
    formatSwapSignedAnalyticsEventProperties(analyticsParams),
  )

  yield* put(addSignature(signatureDetails))

  popupRegistry.addPopup({ type: PopupType.Order, orderHash }, orderHash)
}

const ROUTING_TO_SIGNATURE_TYPE_MAP: {
  [key in Routing.DUTCH_V2 | Routing.DUTCH_V3 | Routing.PRIORITY]: SignatureType
} = {
  [Routing.DUTCH_V2]: SignatureType.SIGN_CARFIWebX_V2_ORDER,
  [Routing.DUTCH_V3]: SignatureType.SIGN_CARFIWebX_V3_ORDER,
  [Routing.PRIORITY]: SignatureType.SIGN_PRIORITY_ORDER,
  // [Routing.LIMIT_ORDER]: SignatureType.SIGN_LIMIT,
}

function getCARFIWebXSignatureInfo({
  step,
  trade,
  chainId,
  routing,
}: {
  step: CARFIWebXSignatureStep
  trade: CARFIWebXTrade
  chainId: UniverseChainId
  routing: Routing.DUTCH_V2 | Routing.DUTCH_V3 | Routing.PRIORITY
}): UnfilledCARFIWebXOrderDetails {
  const swapInfo = getSwapTransactionInfo(trade)

  return {
    type: ROUTING_TO_SIGNATURE_TYPE_MAP[routing],
    id: step.quote.orderId,
    addedTime: Date.now(),
    chainId,
    encodedOrder: trade.quote.quote.encodedOrder,
    offerer: trade.quote.quote.orderInfo.swapper,
    orderHash: trade.quote.quote.orderId,
    status: CARFIWebXOrderStatus.OPEN,
    swapInfo,
  }
}
