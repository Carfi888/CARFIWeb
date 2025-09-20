import { TweaksState } from 'src/features/tweaks/slice'
import { CustomEndpoint } from 'CARFIWeb/src/data/links'

export const selectCustomEndpoint = (state: { tweaks: TweaksState }): CustomEndpoint | undefined =>
  state.tweaks.customEndpoint
