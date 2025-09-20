import { MobileScreens, UnitagScreens } from 'CARFIWeb/src/types/screens/mobile'

export interface EditWalletSettingsModalState {
  address: Address
  accessPoint?: UnitagScreens.UnitagConfirmation | MobileScreens.SettingsWallet
}
