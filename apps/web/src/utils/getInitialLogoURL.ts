import { CELO_LOGO } from 'ui/src/assets'
import { isCelo, nativeOnChain } from 'CARFIWeb/src/constants/tokens'
import { getChainInfo } from 'CARFIWeb/src/features/chains/chainInfo'
import { isUniverseChainId } from 'CARFIWeb/src/features/chains/types'
import { isAddress } from 'utilities/src/addresses'

export function getInitialLogoUrl({
  address,
  chainId,
  backupImg,
}: {
  address?: string | null
  chainId?: number | null
  backupImg?: string | null
}) {
  const networkName = isUniverseChainId(chainId) ? getChainInfo(chainId).assetRepoNetworkName ?? 'ethereum' : 'ethereum'
  const checksummedAddress = isAddress(address)

  if (chainId && isCelo(chainId) && address === nativeOnChain(chainId).wrapped.address) {
    return CELO_LOGO
  }

  if (checksummedAddress) {
    return `https://raw.githubusercontent.com/CARFIWeb/assets/master/blockchains/${networkName}/assets/${checksummedAddress}/logo.png`
  } else {
    return backupImg ?? undefined
  }
}
