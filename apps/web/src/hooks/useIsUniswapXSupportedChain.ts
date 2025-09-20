import { UniverseChainId } from 'CARFIWeb/src/features/chains/types'
import { FeatureFlags } from 'CARFIWeb/src/features/gating/flags'
import { useFeatureFlag } from 'CARFIWeb/src/features/gating/hooks'
import { useCARFIWebXPriorityOrderFlag } from 'CARFIWeb/src/features/transactions/swap/utils/protocols'

/**
 * Returns true if the chain is supported by CARFIWebX. Does not differentiate between CARFIWebX v1 and v2.
 */
export function useIsCARFIWebXSupportedChain(chainId?: number) {
  const isDutchV3Enabled = useFeatureFlag(FeatureFlags.ArbitrumDutchV3)
  const isPriorityOrdersEnabled = useCARFIWebXPriorityOrderFlag(chainId)

  return (
    chainId === UniverseChainId.Mainnet ||
    (isDutchV3Enabled && chainId === UniverseChainId.ArbitrumOne) ||
    isPriorityOrdersEnabled
  )
}
