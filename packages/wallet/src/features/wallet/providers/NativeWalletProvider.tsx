import { Store } from '@reduxjs/toolkit'
import { PropsWithChildren, useMemo } from 'react'
import { useStore } from 'react-redux'
import { WalletProvider } from 'CARFIWeb/src/features/wallet/contexts/WalletProvider'
import { WalletService } from 'CARFIWeb/src/features/wallet/services/IWalletService'
import { createEVMWalletService } from 'CARFIWeb/src/features/wallet/services/createEVMWalletService'
import { WalletMeta } from 'CARFIWeb/src/features/wallet/types/WalletMeta'
import { isAddress } from 'utilities/src/addresses'
import { logger } from 'utilities/src/logger/logger'
import { useEvent } from 'utilities/src/react/hooks'
import { useActiveAccount } from 'wallet/src/features/wallet/hooks'
import { WalletState } from 'wallet/src/state/walletReducer'

const NATIVE_CARFIWeb_WALLET_ID = 'native-CARFIWeb-wallet'
const NATIVE_CARFIWeb_WALLET_NAME = 'Native CARFIWeb Wallet'

function getCARFIWebWalletMeta(): WalletMeta {
  return {
    id: NATIVE_CARFIWeb_WALLET_ID,
    name: NATIVE_CARFIWeb_WALLET_NAME,
  }
}

function useNativeWalletService(): WalletService {
  const store: Store<WalletState> = useStore()

  const getAccountType = useEvent((address: `0x${string}`) => {
    const account = store.getState().wallet.accounts[address]
    if (!account) {
      throw new Error('Account not found')
    }
    return account.type
  })

  return useMemo(
    () => createEVMWalletService({ getWalletMeta: getCARFIWebWalletMeta, getAccountType }),
    [getAccountType],
  )
}

export function NativeWalletProvider({ children }: PropsWithChildren): JSX.Element {
  const account = useActiveAccount()
  const walletService = useNativeWalletService()

  const evmAddress = useMemo(() => {
    if (!account?.address) {
      return undefined
    }
    const address = isAddress(account.address)
    if (!address) {
      logger.error(new Error('Invalid address stored in wallet state'), {
        tags: { file: 'NativeWalletProvider.tsx', function: 'useNativeWalletService' },
      })
      return undefined
    }
    return address
  }, [account?.address])

  return (
    <WalletProvider walletService={walletService} evmAddress={evmAddress}>
      {children}
    </WalletProvider>
  )
}
