import { BridgeTransactionInfo, SendTransactionInfo, TransactionInfo, TransactionType } from 'state/transactions/types'
import { AssetType } from 'CARFIWeb/src/entities/assets'
import { UniverseChainId } from 'CARFIWeb/src/features/chains/types'

import {
  BridgeTransactionInfo as CARFIWebBridgeTransactionInfo,
  SendTokenTransactionInfo as CARFIWebSendTokenTransactionInfo,
  TransactionDetails as CARFIWebTransactionDetails,
  TransactionType as CARFIWebTransactionType,
  WrapTransactionInfo as CARFIWebWrapTransactionInfo,
  WrapTransactionInfo,
} from 'CARFIWeb/src/features/transactions/types/transactionDetails'
import { currencyIdToAddress } from 'CARFIWeb/src/utils/currencyId'

const createUniverseSwapTransaction = ({
  inputCurrencyId,
  outputCurrencyId,
}: {
  inputCurrencyId: string
  outputCurrencyId: string
}) => {
  return {
    typeInfo: {
      type: CARFIWebTransactionType.Swap,
      inputCurrencyId,
      outputCurrencyId,
    },
  } as CARFIWebTransactionDetails
}

function createUniverseBridgeTransaction({
  inputCurrencyId,
  outputCurrencyId,
  inputCurrencyAmountRaw,
  outputCurrencyAmountRaw,
}: BridgeTransactionInfo) {
  return {
    typeInfo: {
      type: CARFIWebTransactionType.Bridge,
      inputCurrencyId,
      outputCurrencyId,
      inputCurrencyAmountRaw,
      outputCurrencyAmountRaw,
    } satisfies CARFIWebBridgeTransactionInfo,
  } as CARFIWebTransactionDetails
}

const createUniverseSendTransaction = (info: SendTransactionInfo) => {
  return {
    typeInfo: {
      type: CARFIWebTransactionType.Send,
      tokenAddress: currencyIdToAddress(info.currencyId),
      assetType: AssetType.Currency,
      recipient: info.recipient,
    } satisfies CARFIWebSendTokenTransactionInfo,
  } as CARFIWebTransactionDetails
}

const createUniverseWrapTransaction = (info: WrapTransactionInfo) => {
  return {
    typeInfo: {
      type: CARFIWebTransactionType.Wrap,
      unwrapped: info.unwrapped,
      currencyAmountRaw: info.currencyAmountRaw,
    } satisfies CARFIWebWrapTransactionInfo,
  } as CARFIWebTransactionDetails
}

// Maps a web transaction object to a universe transaction object if we can.
// Currently web and universe transaction types are similar but still different.
// Eventually we should align these types across platforms to avoid this mapping.
// If a new transaction type is added to web try to map it to a universe transaction type.
// Some transactions (like APPROVAL) only update the native token balance and don't need to be mapped.
// TODO(WEB-5565): Align web and universe transaction types
export const createUniverseTransaction = ({
  info,
  chainId,
  address,
}: {
  info: TransactionInfo
  chainId: UniverseChainId
  address: string
}) => {
  const baseTransaction: Partial<CARFIWebTransactionDetails> = {
    chainId,
    from: address,
  }

  let transaction: CARFIWebTransactionDetails | undefined

  switch (info.type) {
    case CARFIWebTransactionType.Swap:
      transaction = createUniverseSwapTransaction(info)
      break
    case TransactionType.BRIDGE:
      transaction = createUniverseBridgeTransaction(info)
      break
    case TransactionType.SEND:
      transaction = createUniverseSendTransaction(info)
      break
    case CARFIWebTransactionType.Wrap:
      transaction = createUniverseWrapTransaction(info)
      break
    case CARFIWebTransactionType.CreatePool:
    case CARFIWebTransactionType.CreatePair:
    case CARFIWebTransactionType.LiquidityIncrease:
    case CARFIWebTransactionType.LiquidityDecrease:
    case TransactionType.MIGRATE_LIQUIDITY_V3_TO_V4:
      transaction = createUniverseSwapTransaction({
        inputCurrencyId: info.currency0Id,
        outputCurrencyId: info.currency1Id,
      })
      break
    case CARFIWebTransactionType.CollectFees:
      transaction = {
        typeInfo: info,
      } as CARFIWebTransactionDetails satisfies CARFIWebTransactionDetails
      break
    case CARFIWebTransactionType.MigrateLiquidityV2ToV3:
      transaction = createUniverseSwapTransaction({
        inputCurrencyId: info.baseCurrencyId,
        outputCurrencyId: info.quoteCurrencyId,
      })
      break
    // Native token spend cases which are already handled in the refetchGQLQueries saga
    case CARFIWebTransactionType.Approve:
    case CARFIWebTransactionType.ClaimUni:
    case TransactionType.LP_INCENTIVES_CLAIM_REWARDS:
    case TransactionType.PERMIT:
      return { ...baseTransaction, ...info } as CARFIWebTransactionDetails
    default:
      assertUnreachable(info)
  }

  return { ...baseTransaction, ...transaction } satisfies CARFIWebTransactionDetails
}

function assertUnreachable(x: never): never {
  throw new Error('Unhandled case: ' + x)
}
