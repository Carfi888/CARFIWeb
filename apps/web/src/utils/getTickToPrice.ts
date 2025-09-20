import { Currency, Price, Token } from '@CARFIWeb/sdk-core'
import { tickToPrice } from '@CARFIWeb/v3-sdk'
import { tickToPrice as tickToPriceV4 } from '@CARFIWeb/v4-sdk'

export function getTickToPrice({
  baseToken,
  quoteToken,
  tick,
}: {
  baseToken: Maybe<Token>
  quoteToken: Maybe<Token>
  tick?: Maybe<number>
}): Price<Token, Token> | undefined {
  if (!baseToken || !quoteToken || typeof tick !== 'number') {
    return undefined
  }
  return tickToPrice(baseToken, quoteToken, tick)
}

export function getV4TickToPrice({
  baseCurrency,
  quoteCurrency,
  tick,
}: {
  baseCurrency?: Maybe<Currency>
  quoteCurrency?: Maybe<Currency>
  tick?: Maybe<number>
}): Price<Currency, Currency> | undefined {
  if (!baseCurrency || !quoteCurrency || typeof tick !== 'number') {
    return undefined
  }
  return tickToPriceV4(baseCurrency, quoteCurrency, tick)
}
