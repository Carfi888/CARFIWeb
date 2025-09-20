import { getAccount } from '@wagmi/core'
import { wagmiConfig } from 'components/Web3Provider/wagmiConfig'
import { AccountType } from 'CARFIWeb/src/features/accounts/types'
import type { WalletService } from 'CARFIWeb/src/features/wallet/services/IWalletService'
import { createEVMWalletService } from 'CARFIWeb/src/features/wallet/services/createEVMWalletService'
import { WalletMeta } from 'CARFIWeb/src/features/wallet/types/WalletMeta'

export function getExternalEVMWalletService(): WalletService {
  return createEVMWalletService({ getWalletMeta: getWagmiWalletMeta, getAccountType: () => AccountType.SignerMnemonic })
}

function getWagmiWalletMeta(): WalletMeta {
  const { connector } = getAccount(wagmiConfig)

  return {
    id: connector?.id ?? '',
    name: connector?.name,
    icon: connector?.icon,
  }
}
