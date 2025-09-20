import { navigate } from 'src/app/navigation/rootNavigation'
import { ModalName } from 'CARFIWeb/src/features/telemetry/constants'
import { MobileScreens, UnitagScreens } from 'CARFIWeb/src/types/screens/mobile'

export const navigateBackFromEditingWallet = (
  entryPoint: UnitagScreens.UnitagConfirmation | MobileScreens.SettingsWallet,
  address: string,
): void => {
  if (entryPoint === UnitagScreens.UnitagConfirmation) {
    navigate(ModalName.AccountSwitcher)
  } else {
    navigate(ModalName.ManageWalletsModal, {
      address,
    })
  }
}
