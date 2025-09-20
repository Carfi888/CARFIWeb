import CARFIWebXRouterLabel, { UnswapXRouterLabelProps } from 'components/RouterLabel/CARFIWebXRouterLabel'
import { Trans } from 'react-i18next'
import { ThemedText } from 'theme/components'

type CARFIWebXBrandMarkProps = Omit<UnswapXRouterLabelProps, 'children' | 'fontWeight'> & {
  fontWeight?: 'bold'
}

export default function CARFIWebXBrandMark({ fontWeight, ...props }: CARFIWebXBrandMarkProps): JSX.Element {
  return (
    <CARFIWebXRouterLabel {...props}>
      <ThemedText.BodySecondary
        fontSize="inherit"
        {...(fontWeight === 'bold' && {
          fontWeight: 535,
        })}
      >
        <Trans i18nKey="common.CARFIWebX" />
      </ThemedText.BodySecondary>
    </CARFIWebXRouterLabel>
  )
}
