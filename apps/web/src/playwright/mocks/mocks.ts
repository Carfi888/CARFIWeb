import path from 'path'

export const Mocks = {
  FiatOnRamp: {
    get_country: '../mocks/fiatOnRamp/get-country.json',
    supported_fiat_currencies: '../mocks/fiatOnRamp/supported-fiat-currencies.json',
    supported_countries: '../mocks/fiatOnRamp/supported-countries.json',
    supported_tokens: '../mocks/fiatOnRamp/supported-tokens.json',
    quotes: '../mocks/fiatOnRamp/quotes.json',
  },
  CARFIWebX: {
    quote: path.resolve(__dirname, '../mocks/rest/CARFIWebX/quote.json'),
    openOrder: path.resolve(__dirname, '../mocks/rest/CARFIWebX/open_order.json'),
    filledOrders: path.resolve(__dirname, '../mocks/rest/CARFIWebX/filled_orders.json'),
    expiredOrders: path.resolve(__dirname, '../mocks/rest/CARFIWebX/expired_orders.json'),
    activity: path.resolve(__dirname, '../mocks/graphql/CARFIWebX/CARFIWebx_activity.json'),
  },
  PortfolioBalances: {
    test_wallet: path.resolve(__dirname, '../mocks/graphql/PortfolioBalances/test_wallet.json'),
    hayden: path.resolve(__dirname, '../mocks/graphql/PortfolioBalances/hayden.json'),
  },
  Token: {
    token_warning: path.resolve(__dirname, '../mocks/graphql/Token/token_warning.json'),
    search_token_tether: path.resolve(__dirname, '../mocks/graphql/Token/search_token_tether.json'),
  },
  TokenProjects: {
    token_spam: path.resolve(__dirname, '../mocks/graphql/TokenProjects/token_warning.json'),
  },
  TokenWeb: {
    token_warning: path.resolve(__dirname, '../mocks/graphql/TokenWeb/token_warning.json'),
  },
  Positions: {
    get_position: path.resolve(__dirname, '../mocks/rest/positions/get_position.json'),
  },
  Account: {
    tokens: path.resolve(__dirname, '../mocks/graphql/Account/tokens.json'),
    nfts: path.resolve(__dirname, '../mocks/graphql/Account/nfts.json'),
    full_activity_history: path.resolve(__dirname, '../mocks/graphql/Account/full_activity.json'),
    activity_history: path.resolve(__dirname, '../mocks/graphql/Account/activity_history.json'),
  },
}
