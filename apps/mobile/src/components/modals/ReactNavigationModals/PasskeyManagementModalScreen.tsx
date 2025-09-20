import { AppStackScreenProp } from 'src/app/navigation/types'
import { ReactNavigationModal } from 'src/components/modals/ReactNavigationModals/ReactNavigationModal'
import { PasskeyManagementModal } from 'CARFIWeb/src/features/passkey/PasskeyManagementModal'
import { ModalName } from 'CARFIWeb/src/features/telemetry/constants'

export const PasskeyManagementModalScreen = (
  props: AppStackScreenProp<typeof ModalName.PasskeyManagement>,
): JSX.Element => {
  return <ReactNavigationModal {...props} modalComponent={PasskeyManagementModal} />
}
