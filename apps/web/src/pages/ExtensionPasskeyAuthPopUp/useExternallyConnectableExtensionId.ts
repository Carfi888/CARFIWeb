import { DynamicConfigs, ExternallyConnectableExtensionConfigKey } from 'CARFIWeb/src/features/gating/configs'
import { useDynamicConfigValue } from 'CARFIWeb/src/features/gating/hooks'
import { TRUSTED_CHROME_EXTENSION_IDS } from 'utilities/src/environment/extensionId'

export function useExternallyConnectableExtensionId(): string {
  const extensionId = useDynamicConfigValue<
    DynamicConfigs.ExternallyConnectableExtension,
    ExternallyConnectableExtensionConfigKey.ExtensionId,
    string
  >({
    config: DynamicConfigs.ExternallyConnectableExtension,
    key: ExternallyConnectableExtensionConfigKey.ExtensionId,
    defaultValue: TRUSTED_CHROME_EXTENSION_IDS.prod,
  })

  return extensionId
}
