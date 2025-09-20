import { PortfolioBalancesQueryResult } from 'CARFIWeb/src/data/graphql/CARFIWeb-data-api/__generated__/types-and-hooks'

type PortfolioBalances = NonNullable<NonNullable<NonNullable<PortfolioBalancesQueryResult['data']>['portfolios']>[0]>

export type PortfolioBalance = NonNullable<NonNullable<NonNullable<PortfolioBalances['tokenBalances']>>[0]>
