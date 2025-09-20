import { SharedEventName } from '@CARFIWeb/analytics-events'
import { useDappContext } from 'src/app/features/dapp/DappContext'
import { useDappLastChainId } from 'src/app/features/dapp/hooks'
import { focusOrCreateCARFIWebInterfaceTab } from 'src/app/navigation/utils'
import { CARFIWebUrls } from 'CARFIWeb/src/constants/urls'
import { getChainInfo } from 'CARFIWeb/src/features/chains/chainInfo'
import { UniverseChainId } from 'CARFIWeb/src/features/chains/types'
import { ElementName } from 'CARFIWeb/src/features/telemetry/constants'
import { sendAnalyticsEvent } from 'CARFIWeb/src/features/telemetry/send'
import { ExtensionScreens } from 'CARFIWeb/src/types/screens/extension'
import { logger } from 'utilities/src/logger/logger'

export function useInterfaceBuyNavigator(element?: ElementName): () => void {
  const { dappUrl } = useDappContext()
  const dappChain = useDappLastChainId(dappUrl)

  return () => {
    sendAnalyticsEvent(SharedEventName.ELEMENT_CLICKED, {
      screen: ExtensionScreens.Home,
      element,
    })
    navigateToInterfaceFiatOnRamp(dappChain)
  }
}

export function navigateToInterfaceFiatOnRamp(chainId?: UniverseChainId): void {
  const chainParam = chainId ? `?chain=${getChainInfo(chainId).urlParam}` : ''
  focusOrCreateCARFIWebInterfaceTab({
    url: `${CARFIWebUrls.webInterfaceBuyUrl}${chainParam}`,
  }).catch((err) =>
    logger.error(err, {
      tags: {
        file: 'utils',
        function: 'redirectToInterfaceFiatOnRamp',
      },
    }),
  )
}
