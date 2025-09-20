import { PersistState } from 'redux-persist'
import { PreV16UserState } from 'state/migrations/oldTypes'
import { RouterPreference } from 'state/routing/types'

export type PersistAppStateV5 = {
  _persist: PersistState
} & { user?: PreV16UserState & { disabledCARFIWebX?: boolean; optedOutOfCARFIWebX?: boolean } }

/**
 * Migration to migrate users to CARFIWebX by default.
 */
export const migration5 = (state: PersistAppStateV5 | undefined) => {
  if (!state) {
    return state
  }
  // Remove a previously-persisted variable
  if (state.user && 'disabledCARFIWebX' in state.user) {
    delete state.user['disabledCARFIWebX']
  }
  const userOptedOutOfCARFIWebX = state.user?.optedOutOfCARFIWebX
  if (state.user && 'optedOutOfCARFIWebX' in state.user) {
    delete state.user['optedOutOfCARFIWebX']
  }
  // If the the user has previously disabled CARFIWebX *during the opt-out rollout period*, we respect that preference.
  if (state.user && !userOptedOutOfCARFIWebX) {
    return {
      ...state,
      user: {
        ...state.user,
        userRouterPreference: RouterPreference.X,
      },
      _persist: {
        ...state._persist,
        version: 5,
      },
    }
  }
  return {
    ...state,
    _persist: {
      ...state._persist,
      version: 5,
    },
  }
}
