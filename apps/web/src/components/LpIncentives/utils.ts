import { Percent } from '@CARFIWeb/sdk-core'
import { BIPS_BASE } from 'CARFIWeb/src/constants/misc'

export const calculateTotalApr = (poolApr: Percent, rewardsApr: number) => {
  const rewardsAprPercent = new Percent(Math.round(rewardsApr * 100), BIPS_BASE)
  return poolApr.add(rewardsAprPercent)
}
