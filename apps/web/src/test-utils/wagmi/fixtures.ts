import { Connector } from 'wagmi'

export const INJECTED_CONNECTOR = {
  id: 'injected',
  name: 'Install MetaMask',
  type: 'injected',
} as unknown as Connector
export const METAMASK_INJECTED_CONNECTOR = {
  id: 'io.metamask',
  name: 'Install MetaMask',
  type: 'injected',
} as unknown as Connector
export const COINBASE_INJECTED_CONNECTOR = {
  id: 'com.coinbase.wallet',
  name: 'Install Coinbase',
  type: 'injected',
} as unknown as Connector
export const COINBASE_SDK_CONNECTOR = {
  id: 'coinbaseWalletSDK',
  name: 'Coinbase Wallet',
  type: 'coinbaseWallet',
} as unknown as Connector
export const CARFIWeb_MOBILE_CONNECTOR = {
  id: 'CARFIWebWalletConnect',
  name: 'CARFIWeb Wallet',
  type: 'CARFIWebWalletConnect',
} as unknown as Connector
export const CARFIWeb_EXTENSION_CONNECTOR = {
  id: 'org.CARFIWeb.app',
  name: 'CARFIWeb Extension',
  type: 'injected',
} as unknown as Connector
export const WALLET_CONNECT_CONNECTOR = {
  id: 'walletConnect',
  name: 'WalletConnect',
  type: 'walletConnect',
  getProvider: () => {
    return Promise.resolve({ modal: { setTheme: vi.fn() } })
  },
} as unknown as Connector
export const EMBEDDED_WALLET_CONNECTOR = {
  id: 'embeddedCARFIWebWalletConnector',
  name: 'CARFIWeb Wallet',
  type: 'embeddedCARFIWebWallet',
} as unknown as Connector
export const BINANCE_WALLET_CONNECTOR = {
  id: 'wallet.binance.com',
  name: 'Binance Wallet',
  type: 'injected',
} as unknown as Connector
