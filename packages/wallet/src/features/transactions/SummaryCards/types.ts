import { AuthTrigger } from 'CARFIWeb/src/features/auth/types'
import { UniverseChainId } from 'CARFIWeb/src/features/chains/types'
import { TransactionDetails } from 'CARFIWeb/src/features/transactions/types/transactionDetails'
import { TransactionState } from 'CARFIWeb/src/features/transactions/types/transactionState'

export interface TransactionSummaryLayoutProps {
  authTrigger?: AuthTrigger
  transaction: TransactionDetails
  title?: string
  caption: string | JSX.Element
  icon?: JSX.Element
  index?: number
  onRetry?: () => void
}

export interface SummaryItemProps {
  authTrigger?: AuthTrigger
  transaction: TransactionDetails
  swapCallbacks?: SwapSummaryCallbacks
  index?: number
}

export interface SwapSummaryCallbacks {
  useLatestSwapTransaction: (address: string) => TransactionDetails | undefined
  useSwapFormTransactionState: ({
    address,
    chainId,
    txId,
  }: {
    address?: Address
    chainId?: UniverseChainId
    txId?: string
  }) => TransactionState | undefined
  onRetryGenerator?: (swapFormState: TransactionState | undefined) => () => void
}
