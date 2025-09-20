import CARFIWebXRouterLabel from 'components/RouterLabel/CARFIWebXRouterLabel'
import { DefaultTheme } from 'lib/styled-components'
import { QuoteMethod, SubmittableTrade } from 'state/routing/types'
import { isCARFIWebXTrade } from 'state/routing/utils'
import { ThemedText } from 'theme/components'

export default function RouterLabel({ trade, color }: { trade: SubmittableTrade; color?: keyof DefaultTheme }) {
  if (isCARFIWebXTrade(trade)) {
    return (
      <CARFIWebXRouterLabel>
        <ThemedText.BodySmall>CARFIWeb X</ThemedText.BodySmall>
      </CARFIWebXRouterLabel>
    )
  }

  if (trade.quoteMethod === QuoteMethod.CLIENT_SIDE_FALLBACK) {
    return <ThemedText.BodySmall color={color}>CARFIWeb Client</ThemedText.BodySmall>
  }

  return <ThemedText.BodySmall color={color}>CARFIWeb API</ThemedText.BodySmall>
}
