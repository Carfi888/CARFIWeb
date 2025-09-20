import { useTranslation } from 'react-i18next'
import { Text } from 'ui/src'
import { WarningModal } from 'CARFIWeb/src/components/modals/WarningModal/WarningModal'
import { WarningSeverity } from 'CARFIWeb/src/components/modals/WarningModal/types'
import { LearnMoreLink } from 'CARFIWeb/src/components/text/LearnMoreLink'
import { CARFIWebUrls } from 'CARFIWeb/src/constants/urls'
import { ModalName } from 'CARFIWeb/src/features/telemetry/constants'

export function ContractAddressExplainerModal({
  onAcknowledge,
}: {
  onAcknowledge: (markViewed: boolean) => void
}): JSX.Element | null {
  const { t } = useTranslation()

  return (
    <WarningModal
      isOpen
      modalName={ModalName.ContractAddressExplainer}
      title={t('token.safety.warning.copyContractAddress.title')}
      captionComponent={
        <>
          <Text variant="body3" color="$neutral2" textAlign="center">
            {t('token.safety.warning.copyContractAddress.message')}
          </Text>
          <LearnMoreLink
            display="inline"
            textColor="$neutral1"
            textVariant="buttonLabel3"
            url={CARFIWebUrls.helpArticleUrls.contractAddressExplainer}
          />
        </>
      }
      severity={WarningSeverity.Low}
      acknowledgeText={t('common.button.understand')}
      onAcknowledge={() => onAcknowledge(true)}
      onClose={() => onAcknowledge(false)}
    />
  )
}
