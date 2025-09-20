import { useDispatch } from 'react-redux'
import { pushNotification } from 'CARFIWeb/src/features/notifications/slice'
import { AppNotificationType, CopyNotificationType } from 'CARFIWeb/src/features/notifications/types'
import { setClipboard } from 'CARFIWeb/src/utils/clipboard'
import { useEvent } from 'utilities/src/react/hooks'
import { CopyToClipboardFunction } from 'wallet/src/components/copy/useCopyToClipboard'

/**
 * Hook for copying text to clipboard with notification
 * Native implementation using expo-clipboard
 */
export function useCopyToClipboard(): CopyToClipboardFunction {
  const dispatch = useDispatch()

  return useEvent(async ({ textToCopy, copyType }: { textToCopy: string; copyType: CopyNotificationType }) => {
    try {
      await setClipboard(textToCopy)

      dispatch(
        pushNotification({
          type: AppNotificationType.Copied,
          copyType,
        }),
      )
    } catch (e) {
      dispatch(
        pushNotification({
          type: AppNotificationType.CopyFailed,
          copyType,
        }),
      )
    }
  })
}
