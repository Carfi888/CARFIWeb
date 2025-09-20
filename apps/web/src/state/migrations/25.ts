import { PersistState } from 'redux-persist'
import { TokensState } from 'CARFIWeb/src/features/tokens/slice/slice'
import { removeThaiBahtFromFiatCurrency } from 'CARFIWeb/src/state/CARFIWebMigrations'

type PersistAppStateV25 = {
  _persist: PersistState
  tokens?: TokensState
}

export const migration25 = (state: PersistAppStateV25 | undefined) => {
  if (!state) {
    return undefined
  }
  return {
    ...removeThaiBahtFromFiatCurrency(state),
    _persist: { ...state._persist, version: 25 },
  }
}
