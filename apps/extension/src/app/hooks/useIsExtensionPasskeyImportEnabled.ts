import { FeatureFlags } from 'CARFIWeb/src/features/gating/flags'
import { useFeatureFlag } from 'CARFIWeb/src/features/gating/hooks'

export function useIsExtensionPasskeyImportEnabled(): boolean {
  return useFeatureFlag(FeatureFlags.EmbeddedWallet)
}
