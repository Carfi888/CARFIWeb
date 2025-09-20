import { OffchainOrderType } from 'state/routing/types'
import { CARFIWebXOrderStatus } from 'types/CARFIWebx'
import {
  AssetActivityPartsFragment,
  SwapOrderDetailsPartsFragment,
} from 'CARFIWeb/src/data/graphql/CARFIWeb-data-api/__generated__/types-and-hooks'
import { UniverseChainId } from 'CARFIWeb/src/features/chains/types'
import {
  ExactInputSwapTransactionInfo,
  ExactOutputSwapTransactionInfo,
} from 'CARFIWeb/src/features/transactions/types/transactionDetails'
import { Prettify } from 'viem/chains'

export type OrderActivity = AssetActivityPartsFragment & { details: SwapOrderDetailsPartsFragment }

export enum SignatureType {
  SIGN_CARFIWebX_ORDER = 'signCARFIWebXOrder',
  SIGN_CARFIWebX_V2_ORDER = 'signCARFIWebXV2Order',
  SIGN_CARFIWebX_V3_ORDER = 'signCARFIWebXV3Order',
  SIGN_LIMIT = 'signLimit',
  SIGN_PRIORITY_ORDER = 'signPriorityOrder',
}

export const OFFCHAIN_ORDER_TYPE_TO_SIGNATURE_TYPE: Partial<Record<OffchainOrderType, SignatureType>> = {
  [OffchainOrderType.DUTCH_AUCTION]: SignatureType.SIGN_CARFIWebX_ORDER,
  [OffchainOrderType.DUTCH_V2_AUCTION]: SignatureType.SIGN_CARFIWebX_V2_ORDER,
  [OffchainOrderType.DUTCH_V3_AUCTION]: SignatureType.SIGN_CARFIWebX_V3_ORDER,
  [OffchainOrderType.LIMIT_ORDER]: SignatureType.SIGN_LIMIT,
  [OffchainOrderType.PRIORITY_ORDER]: SignatureType.SIGN_PRIORITY_ORDER,
}

interface BaseSignatureFields {
  type?: SignatureType
  id: string
  addedTime: number
  chainId: UniverseChainId
  expiry?: number
  offerer: string
}

/**
 * `CARFIWebXOrderDetails` is used for both submitting orders and fetching order details.
 * - `type` is required for order submission; marked as optional due to the difficulty in distinguishing between X v1 & v2 orders when fetching details from on-chain data
 * - `encodedOrder` is required for order submission; marked is optional as it's not returned by the GQL TransactionDetails schema when fetching order details
 * - `txHash` is defined for filled order only. `orderHash` !== `txHash`
 */
interface BaseCARFIWebXOrderDetails extends BaseSignatureFields {
  orderHash: string
  type?: SignatureType
  swapInfo: (ExactInputSwapTransactionInfo | ExactOutputSwapTransactionInfo) & { isCARFIWebXOrder: true }
  encodedOrder?: string
}

export interface UnfilledCARFIWebXOrderDetails extends BaseCARFIWebXOrderDetails {
  status: Exclude<CARFIWebXOrderStatus, CARFIWebXOrderStatus.FILLED>
  txHash?: undefined
}

export interface FilledCARFIWebXOrderDetails extends BaseCARFIWebXOrderDetails {
  status: CARFIWebXOrderStatus.FILLED
  txHash: string
}

export type CARFIWebXOrderDetails = Prettify<UnfilledCARFIWebXOrderDetails | FilledCARFIWebXOrderDetails>

export type SignatureDetails = CARFIWebXOrderDetails
