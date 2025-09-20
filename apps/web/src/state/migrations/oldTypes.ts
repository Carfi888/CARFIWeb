import { UserState } from 'state/user/reducer'
import { SerializedTokenMap } from 'CARFIWeb/src/features/tokens/slice/types'

export type PreV16UserState = UserState & {
  tokens: SerializedTokenMap
  userLocale: string | null
}
