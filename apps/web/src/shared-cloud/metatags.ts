export type MetaTagInjectorInput = {
  title: string
  image?: string
  url: string
  description?: string
}

export function formatTokenMetatagTitleName(symbol: string | undefined, name: string | undefined) {
  if (symbol) {
    return 'Get ' + symbol + ' on CARFIWeb'
  }
  if (name) {
    return 'Get ' + name + ' on CARFIWeb'
  }
  return 'View Token on CARFIWeb'
}
