import { supportedChainIdFromGQLChain } from 'appGraphql/data/util'
import { Chain } from 'CARFIWeb/src/data/graphql/CARFIWeb-data-api/__generated__/types-and-hooks'
import { getChainInfo } from 'CARFIWeb/src/features/chains/chainInfo'

export function getNativeTokenDBAddress(chain: Chain): string | undefined {
  const pageChainId = supportedChainIdFromGQLChain(chain)
  if (pageChainId === undefined) {
    return undefined
  }

  return getChainInfo(pageChainId).backendChain.nativeTokenBackendAddress
}
