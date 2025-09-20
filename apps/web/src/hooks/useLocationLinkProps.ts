import { stringify } from 'qs'
import { useMemo } from 'react'
import type { To } from 'react-router-dom'
import { useLocation } from 'react-router-dom'
import { useUrlContext } from 'CARFIWeb/src/contexts/UrlContext'
import { Locale } from 'CARFIWeb/src/features/language/constants'

export function useLocationLinkProps(locale: Locale | null): {
  to?: To
} {
  const location = useLocation()
  const { useParsedQueryString } = useUrlContext()
  const qs = useParsedQueryString()

  return useMemo(
    () =>
      !locale
        ? {}
        : {
            to: {
              ...location,
              search: stringify({ ...qs, lng: locale }),
            },
          },
    [location, qs, locale],
  )
}
