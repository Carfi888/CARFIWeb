import { call, put } from 'typed-redux-saga'
import { submitOrder } from 'CARFIWeb/src/data/apiClients/tradingApi/TradingApiClient'
import { DutchQuoteV2, DutchQuoteV3, PriorityQuote, Routing } from 'CARFIWeb/src/data/tradingApi/__generated__/index'
import { AccountMeta } from 'CARFIWeb/src/features/accounts/types'
import { UniverseChainId } from 'CARFIWeb/src/features/chains/types'
import { pushNotification } from 'CARFIWeb/src/features/notifications/slice'
import { AppNotificationType } from 'CARFIWeb/src/features/notifications/types'
import { WalletEventName } from 'CARFIWeb/src/features/telemetry/constants'
import { sendAnalyticsEvent } from 'CARFIWeb/src/features/telemetry/send'
import { SwapTradeBaseProperties } from 'CARFIWeb/src/features/telemetry/types'
import { signTypedData } from 'CARFIWeb/src/features/transactions/signing'
import { transactionActions } from 'CARFIWeb/src/features/transactions/slice'
import { getRouteAnalyticsData } from 'CARFIWeb/src/features/transactions/swap/analytics'
import { ValidatedPermit } from 'CARFIWeb/src/features/transactions/swap/utils/trade'
import {
  QueuedOrderStatus,
  TransactionOriginType,
  TransactionStatus,
  TransactionTypeInfo,
  CARFIWebXOrderDetails,
} from 'CARFIWeb/src/features/transactions/types/transactionDetails'
import { WrapType } from 'CARFIWeb/src/features/transactions/types/wrap'
import { createTransactionId } from 'CARFIWeb/src/utils/createTransactionId'
import { logger } from 'utilities/src/logger/logger'
import { ONE_SECOND_MS } from 'utilities/src/time/time'
import { waitForTransactionConfirmation } from 'wallet/src/features/transactions/swap/confirmation'
import { getSignerManager } from 'wallet/src/features/wallet/context'

// If the app is closed during the waiting period and then reopened, the saga will resume;
// the order should not be submitted if too much time has passed as it may be stale.
export const ORDER_STALENESS_THRESHOLD = 45 * ONE_SECOND_MS

export interface SubmitCARFIWebXOrderParams {
  // internal id used for tracking transactions before they're submitted
  txId?: string
  quote: DutchQuoteV2 | DutchQuoteV3 | PriorityQuote
  routing: Routing.DUTCH_V2 | Routing.DUTCH_V3 | Routing.PRIORITY
  permit: ValidatedPermit
  chainId: UniverseChainId
  account: AccountMeta
  typeInfo: TransactionTypeInfo
  analytics: SwapTradeBaseProperties
  approveTxHash?: string
  onSuccess: () => void
  onFailure: () => void
}

export function* submitCARFIWebXOrder(params: SubmitCARFIWebXOrderParams) {
  const { quote, routing, permit, approveTxHash, txId, chainId, typeInfo, account, analytics, onSuccess, onFailure } =
    params

  const orderHash = quote.orderId

  const order = {
    routing,
    orderHash,
    id: txId ?? createTransactionId(),
    chainId,
    typeInfo,
    from: account.address,
    addedTime: Date.now(),
    status: TransactionStatus.Pending,
    queueStatus: QueuedOrderStatus.Waiting,
    transactionOriginType: TransactionOriginType.Internal,
  } satisfies CARFIWebXOrderDetails

  yield* put(transactionActions.addTransaction(order))
  logger.debug('submitOrder', 'addOrder', 'order added:', { chainId, orderHash, ...typeInfo })

  if (approveTxHash) {
    const waitStartTime = Date.now()

    const { success } = yield* waitForTransactionConfirmation({ hash: approveTxHash })
    let failureCondition: QueuedOrderStatus | undefined

    if (!success) {
      failureCondition = QueuedOrderStatus.ApprovalFailed
    } else if (Date.now() - waitStartTime > ORDER_STALENESS_THRESHOLD) {
      failureCondition = QueuedOrderStatus.Stale
    }

    if (failureCondition) {
      yield* put(transactionActions.updateTransaction({ ...order, queueStatus: failureCondition }))
      yield* call(onFailure)
      return
    }
  }

  // Submit transaction
  try {
    const addedTime = Date.now() // refresh the addedTime to match the actual submission time
    yield* put(transactionActions.updateTransaction({ ...order, queueStatus: QueuedOrderStatus.Submitted, addedTime }))

    const signerManager = yield* call(getSignerManager)
    const signer = yield* call([signerManager, 'getSignerForAccount'], account)

    const signature = yield* call(signTypedData, {
      domain: permit.domain,
      types: permit.types,
      value: permit.values,
      signer,
    })

    yield* call(submitOrder, { signature, quote, routing })
  } catch {
    // In the rare event that submission fails, we update the order status to prompt the user.
    // If the app is closed before this catch block is reached, orderWatcherSaga will handle the failure upon reopening.
    yield* put(transactionActions.updateTransaction({ ...order, queueStatus: QueuedOrderStatus.SubmissionFailed }))
    yield* call(onFailure)
    return
  }

  const properties = {
    order_hash: orderHash,
    ...analytics,
    ...getRouteAnalyticsData({ routing }),
  }
  yield* call(sendAnalyticsEvent, WalletEventName.SwapSubmitted, properties)

  yield* put(pushNotification({ type: AppNotificationType.SwapPending, wrapType: WrapType.NotApplicable }))
  // onSuccess does not need to be wrapped in yield* call() here, but doing so makes it easier to test call ordering in submitOrder.test.ts
  yield* call(onSuccess)
}
