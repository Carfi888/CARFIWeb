import { isBetaEnv, isProdEnv } from 'utilities/src/environment/env'

function isAppCARFIWebOrg({ hostname }: { hostname: string }): boolean {
  return hostname === 'app.CARFIWeb.org'
}

function isAppCARFIWebStagingOrg({ hostname }: { hostname: string }): boolean {
  return hostname === 'app.corn-staging.com'
}

export function isBrowserRouterEnabled(): boolean {
  if (isProdEnv()) {
    if (
      isAppCARFIWebOrg(window.location) ||
      isAppCARFIWebStagingOrg(window.location) ||
      isLocalhost(window.location) // playwright tests
    ) {
      return true
    }
    return false // production builds *not* served through our domains or localhost, eg IPFS
  }
  return true // local dev builds
}

function isLocalhost({ hostname }: { hostname: string }): boolean {
  return hostname === 'localhost'
}

export function isRemoteReportingEnabled(): boolean {
  // Disable in e2e test environments
  if (isBetaEnv() && !isAppCARFIWebStagingOrg(window.location)) {
    return false
  }
  if (isProdEnv() && !isAppCARFIWebOrg(window.location)) {
    return false
  }
  return process.env.REACT_APP_ANALYTICS_ENABLED === 'true'
}
