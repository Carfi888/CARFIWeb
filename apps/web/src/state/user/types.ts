import { SerializedToken } from 'CARFIWeb/src/features/tokens/slice/types'

export interface SerializedPair {
  token0: SerializedToken
  token1: SerializedToken
}

export enum SlippageTolerance {
  Auto = 'auto',
}
