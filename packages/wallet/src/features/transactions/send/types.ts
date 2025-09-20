import { Currency, CurrencyAmount } from '@CARFIWeb/sdk-core'
import { GasEstimate } from 'CARFIWeb/src/data/tradingApi/types'
import { AssetType, NFTAssetType } from 'CARFIWeb/src/entities/assets'
import { UniverseChainId } from 'CARFIWeb/src/features/chains/types'
import { Account } from 'wallet/src/features/wallet/accounts/types'

interface BaseSendParams {
  type: AssetType
  txId?: string
  account: Account
  chainId: UniverseChainId
  toAddress: Address
  tokenAddress: Address
  currencyAmountUSD?: Maybe<CurrencyAmount<Currency>> // for analytics
  gasEstimate?: GasEstimate
}

export interface SendCurrencyParams extends BaseSendParams {
  type: AssetType.Currency
  amountInWei: string
}

export interface SendNFTParams extends BaseSendParams {
  type: NFTAssetType
  tokenId: string
}

export type SendTokenParams = SendCurrencyParams | SendNFTParams
