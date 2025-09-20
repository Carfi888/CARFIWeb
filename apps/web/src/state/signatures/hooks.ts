import { useAccount } from 'hooks/useAccount'
import { useCallback, useMemo } from 'react'
import { useDispatch } from 'react-redux'
import { useAppSelector } from 'state/hooks'
import { OffchainOrderType } from 'state/routing/types'
import { addSignature } from 'state/signatures/reducer'
import {
  OFFCHAIN_ORDER_TYPE_TO_SIGNATURE_TYPE,
  SignatureDetails,
  SignatureType,
  CARFIWebXOrderDetails,
} from 'state/signatures/types'
import { CARFIWebXOrderStatus } from 'types/CARFIWebx'
import { UniverseChainId } from 'CARFIWeb/src/features/chains/types'

export function useAllSignatures(): { [id: string]: SignatureDetails } {
  const account = useAccount()
  const signatures = useAppSelector((state) => state.signatures)
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
  if (!account.address || !signatures[account.address]) {
    return {}
  }
  return signatures[account.address]
}

export function usePendingOrders(): CARFIWebXOrderDetails[] {
  const signatures = useAllSignatures()
  return useMemo(() => {
    return Object.values(signatures).filter(isPendingOrder)
  }, [signatures])
}

export function useOrder(orderHash: string): CARFIWebXOrderDetails | undefined {
  const signatures = useAllSignatures()
  return useMemo(() => {
    const order = signatures[orderHash]
    if (
      // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
      !order ||
      ![
        SignatureType.SIGN_CARFIWebX_ORDER,
        SignatureType.SIGN_CARFIWebX_V2_ORDER,
        SignatureType.SIGN_CARFIWebX_V3_ORDER,
        SignatureType.SIGN_LIMIT,
        SignatureType.SIGN_PRIORITY_ORDER,
      ].includes(order.type as SignatureType)
    ) {
      return undefined
    }
    return order
  }, [signatures, orderHash])
}

export function useAddOrder() {
  const dispatch = useDispatch()

  return useCallback(
    ({
      offerer,
      orderHash,
      chainId,
      expiry,
      swapInfo,
      encodedOrder,
      offchainOrderType,
    }: {
      offerer: string
      orderHash: string
      chainId: UniverseChainId
      expiry: number
      swapInfo: CARFIWebXOrderDetails['swapInfo']
      encodedOrder: string
      offchainOrderType: OffchainOrderType
    }) => {
      dispatch(
        addSignature({
          type: OFFCHAIN_ORDER_TYPE_TO_SIGNATURE_TYPE[offchainOrderType],
          offerer,
          id: orderHash,
          chainId,
          expiry,
          orderHash,
          swapInfo,
          status: CARFIWebXOrderStatus.OPEN,
          addedTime: Date.now(),
          encodedOrder,
        }),
      )
    },
    [dispatch],
  )
}

export function isFinalizedOrder(order: CARFIWebXOrderDetails) {
  if (order.type === SignatureType.SIGN_LIMIT) {
    return ![
      CARFIWebXOrderStatus.OPEN,
      CARFIWebXOrderStatus.PENDING_CANCELLATION,
      CARFIWebXOrderStatus.INSUFFICIENT_FUNDS,
    ].includes(order.status)
  } else {
    return ![CARFIWebXOrderStatus.OPEN, CARFIWebXOrderStatus.PENDING_CANCELLATION].includes(order.status)
  }
}

export function isOnChainOrder(orderStatus: CARFIWebXOrderStatus) {
  return orderStatus === CARFIWebXOrderStatus.FILLED
}

function isPendingOrder(signature: SignatureDetails): signature is CARFIWebXOrderDetails {
  if (signature.type === SignatureType.SIGN_LIMIT) {
    return [
      CARFIWebXOrderStatus.OPEN,
      CARFIWebXOrderStatus.PENDING_CANCELLATION,
      CARFIWebXOrderStatus.INSUFFICIENT_FUNDS,
    ].includes(signature.status)
  } else if (
    signature.type === SignatureType.SIGN_CARFIWebX_ORDER ||
    signature.type === SignatureType.SIGN_CARFIWebX_V2_ORDER ||
    signature.type === SignatureType.SIGN_CARFIWebX_V3_ORDER ||
    signature.type === SignatureType.SIGN_PRIORITY_ORDER
  ) {
    return [
      CARFIWebXOrderStatus.OPEN,
      CARFIWebXOrderStatus.PENDING_CANCELLATION,
      CARFIWebXOrderStatus.INSUFFICIENT_FUNDS,
    ].includes(signature.status)
  }
  return false
}
