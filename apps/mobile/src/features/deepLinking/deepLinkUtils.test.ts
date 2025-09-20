import { DeepLinkAction, parseDeepLinkUrl } from 'src/features/deepLinking/deepLinkUtils'

describe('getDeepLinkAction', () => {
  it.each`
    url                                                                                                  | expected
    ${'https://app.CARFIWeb.org/app?screen=transaction&fiatOnRamp=true&userAddress=0x123'}                | ${DeepLinkAction.CARFIWebWebLink}
    ${'CARFIWeb://wc?uri=wc:123@2?relay-protocol=irn&symKey=51e'}                                         | ${DeepLinkAction.WalletConnectAsParam}
    ${'CARFIWeb://wc:123@2?relay-protocol=irn&symKey=51e'}                                                | ${DeepLinkAction.CARFIWebWalletConnect}
    ${'CARFIWeb://widget/#/tokens/ethereum/0x...'}                                                        | ${DeepLinkAction.CARFIWebWidget}
    ${'CARFIWeb://scantastic?param=value'}                                                                | ${DeepLinkAction.Scantastic}
    ${'CARFIWeb://uwulink?param=value'}                                                                   | ${DeepLinkAction.UwuLink}
    ${'https://CARFIWeb.org/app?screen=transaction&fiatOnRamp=true&userAddress=0x123'}                    | ${DeepLinkAction.ShowTransactionAfterFiatOnRamp}
    ${'https://CARFIWeb.org/app?screen=transaction&fiatOffRamp=true&userAddress=0x123'}                   | ${DeepLinkAction.ShowTransactionAfterFiatOffRampScreen}
    ${'https://CARFIWeb.org/app?screen=transaction&userAddress=0x123'}                                    | ${DeepLinkAction.TransactionScreen}
    ${'https://CARFIWeb.org/app?screen=swap&userAddress=0x123'}                                           | ${DeepLinkAction.SwapScreen}
    ${'CARFIWeb://unsupported'}                                                                           | ${DeepLinkAction.SkipNonWalletConnect}
    ${'https://CARFIWeb.org/app/wc?uri=wc:123'}                                                           | ${DeepLinkAction.UniversalWalletConnectLink}
    ${'wc:123@2?relay-protocol=irn&symKey=51e'}                                                          | ${DeepLinkAction.WalletConnect}
    ${'https://CARFIWeb.org/app?screen=unknown'}                                                          | ${DeepLinkAction.Unknown}
    ${'CARFIWeb://app/fiatonramp?userAddress=0x123&source=push'}                                          | ${DeepLinkAction.FiatOnRampScreen}
    ${'CARFIWeb://app/tokendetails?currencyId=10-0x6fd9d7ad17242c41f7131d257212c54a0e816691&source=push'} | ${DeepLinkAction.TokenDetails}
  `('url=$url should return expected=$expected', ({ url, expected }) => {
    expect(parseDeepLinkUrl(url).action).toEqual(expected)
  })
})
