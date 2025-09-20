import { Currency } from '@CARFIWeb/sdk-core'
import { WRAPPED_NATIVE_CURRENCY, nativeOnChain } from 'CARFIWeb/src/constants/tokens'

export function unwrappedToken(currency: Currency): Currency {
  if (currency.isNative) {
    return currency
  }
  if (WRAPPED_NATIVE_CURRENCY[currency.chainId]?.equals(currency)) {
    return nativeOnChain(currency.chainId)
  }
  return currency
}
