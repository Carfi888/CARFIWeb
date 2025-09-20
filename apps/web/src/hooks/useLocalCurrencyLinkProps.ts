import { stringify } from 'qs'
import { useMemo } from 'react'
import { useDispatch } from 'react-redux'
import type { To } from 'react-router-dom'
import { useLocation } from 'react-router-dom'
import { useUrlContext } from 'CARFIWeb/src/contexts/UrlContext'
import { FiatCurrency } from 'CARFIWeb/src/features/fiatCurrency/constants'
import { useAppFiatCurrency } from 'CARFIWeb/src/features/fiatCurrency/hooks'
import { setCurrentFiatCurrency } from 'CARFIWeb/src/features/settings/slice'
import { InterfaceEventName } from 'CARFIWeb/src/features/telemetry/constants'
import { sendAnalyticsEvent } from 'CARFIWeb/src/features/telemetry/send'

export function useLocalCurrencyLinkProps(localCurrency?: FiatCurrency): {
  to?: To
  onClick?: () => void
} {
  const dispatch = useDispatch()
  const location = useLocation()
  const { useParsedQueryString } = useUrlContext()
  const qs = useParsedQueryString()
  const activeLocalCurrency = useAppFiatCurrency()

  return useMemo(
    () =>
      !localCurrency
        ? {}
        : {
            to: {
              ...location,
              search: stringify({ ...qs, cur: localCurrency }),
            },
            onClick: () => {
              dispatch(setCurrentFiatCurrency(localCurrency))
              sendAnalyticsEvent(InterfaceEventName.LocalCurrencySelected, {
                previous_local_currency: activeLocalCurrency,
                new_local_currency: localCurrency,
              })
            },
          },
    [localCurrency, location, qs, dispatch, activeLocalCurrency],
  )
}
