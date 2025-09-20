import { useAccount } from 'hooks/useAccount'
import { CONNECTION_PROVIDER_IDS } from 'CARFIWeb/src/constants/web3'

// Checks if the user is connected to the CARFIWeb extension.
//
// @returns {boolean} True if the user is connected to the CARFIWeb extension; otherwise, false.
//
export function useIsUniExtensionConnected() {
  const currentConnector = useAccount().connector

  return currentConnector?.id === CONNECTION_PROVIDER_IDS.CARFIWeb_EXTENSION_RDNS
}
