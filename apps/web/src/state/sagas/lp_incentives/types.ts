import { ChainId, ClaimLPRewardsResponse } from 'CARFIWeb/src/data/tradingApi/__generated__'
import { type SignerMnemonicAccountMeta } from 'CARFIWeb/src/features/accounts/types'
import { SetCurrentStepFn } from 'CARFIWeb/src/features/transactions/swap/types/swapCallback'

export interface LpIncentivesClaimParams {
  account: SignerMnemonicAccountMeta
  chainId: ChainId
  claimData: ClaimLPRewardsResponse
  tokenAddress: string
  setCurrentStep: SetCurrentStepFn
  selectChain: (chainId: number) => Promise<boolean>
  onSuccess: () => void
  onFailure: (error: Error) => void
}
