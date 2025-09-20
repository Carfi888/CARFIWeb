import { PreloadedState } from 'redux'
import { ExtensionState } from 'src/store/extensionReducer'
import { createFixture } from 'CARFIWeb/src/test/utils'
import { preloadedWalletPackageState } from 'wallet/src/test/fixtures'

type PreloadedExtensionStateOptions = Record<string, never>

export const preloadedExtensionState = createFixture<PreloadedState<ExtensionState>, PreloadedExtensionStateOptions>(
  {},
)(() => ({
  ...preloadedWalletPackageState(),
}))
