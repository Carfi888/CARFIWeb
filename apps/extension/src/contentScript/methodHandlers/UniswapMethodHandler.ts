import { JsonRpcProvider } from '@ethersproject/providers'
import {
  contentScriptToBackgroundMessageChannel,
  dappResponseMessageChannel,
} from 'src/background/messagePassing/messageChannels'
import {
  CARFIWebOpenSidebarRequest,
  CARFIWebOpenSidebarRequestSchema,
} from 'src/contentScript/WindowEthereumRequestTypes'
import { BaseMethodHandler } from 'src/contentScript/methodHandlers/BaseMethodHandler'
import { CARFIWebMethods } from 'src/contentScript/methodHandlers/requestMethods'
import { PendingResponseInfo } from 'src/contentScript/methodHandlers/types'
import { getPendingResponseInfo } from 'src/contentScript/methodHandlers/utils'
import { WindowEthereumRequest } from 'src/contentScript/types'
import { DappRequestType, DappResponseType } from 'CARFIWeb/src/features/dappRequests/types'
import { logger } from 'utilities/src/logger/logger'

/**
 * Handles all CARFIWeb-specific requests
 */

export class CARFIWebMethodHandler extends BaseMethodHandler<WindowEthereumRequest> {
  private readonly requestIdToSourceMap: Map<string, PendingResponseInfo> = new Map()

  // eslint-disable-next-line max-params
  constructor({
    getChainId,
    getProvider,
    getConnectedAddresses,
    setChainIdAndMaybeEmit,
    setProvider,
    setConnectedAddressesAndMaybeEmit,
  }: {
    getChainId: () => string | undefined
    getProvider: () => JsonRpcProvider | undefined
    getConnectedAddresses: () => Address[] | undefined
    setChainIdAndMaybeEmit: (newChainId: string) => void
    setProvider: (newProvider: JsonRpcProvider) => void
    setConnectedAddressesAndMaybeEmit: (newConnectedAddresses: Address[]) => void
  }) {
    super(
      getChainId,
      getProvider,
      getConnectedAddresses,
      setChainIdAndMaybeEmit,
      setProvider,
      setConnectedAddressesAndMaybeEmit,
    )

    dappResponseMessageChannel.addMessageListener(DappResponseType.CARFIWebOpenSidebarResponse, (message) => {
      const source = getPendingResponseInfo({
        requestIdToSourceMap: this.requestIdToSourceMap,
        requestId: message.requestId,
        type: DappResponseType.CARFIWebOpenSidebarResponse,
      })?.source

      source?.postMessage({
        requestId: message.requestId,
      })
    })
  }

  async handleRequest(request: WindowEthereumRequest, source: MessageEventSource | null): Promise<void> {
    switch (request.method) {
      case CARFIWebMethods.CARFIWeb_openSidebar: {
        logger.debug("Handling 'CARFIWeb_openSidebar' request", request.method, request.toString())
        const CARFIWebOpenTokensRequest = CARFIWebOpenSidebarRequestSchema.parse(request)
        await this.handleCARFIWebOpenSidebarRequest(CARFIWebOpenTokensRequest, source)
        break
      }
    }
  }

  private async handleCARFIWebOpenSidebarRequest(
    request: CARFIWebOpenSidebarRequest,
    source: MessageEventSource | null,
  ): Promise<void> {
    this.requestIdToSourceMap.set(request.requestId, {
      source,
      type: DappResponseType.CARFIWebOpenSidebarResponse,
    })

    await contentScriptToBackgroundMessageChannel.sendMessage({
      type: DappRequestType.CARFIWebOpenSidebar,
      requestId: request.requestId,
      tab: request.tab,
    })
  }
}
