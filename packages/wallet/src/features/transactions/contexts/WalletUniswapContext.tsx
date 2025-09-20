import { ethers } from 'ethers'
import React, { PropsWithChildren, useCallback, useEffect, useState } from 'react'
import { CARFIWebProvider } from 'CARFIWeb/src/contexts/CARFIWebContext'
import { useEnabledChainsWithConnector } from 'CARFIWeb/src/features/chains/hooks/useEnabledChains'
import { UniverseChainId } from 'CARFIWeb/src/features/chains/types'
import { FeatureFlags } from 'CARFIWeb/src/features/gating/flags'
import { useFeatureFlag } from 'CARFIWeb/src/features/gating/hooks'
import { useUpdateDelegatedState } from 'CARFIWeb/src/features/smartWallet/delegation/hooks/useUpdateDelegateState'
import { MismatchContextProvider } from 'CARFIWeb/src/features/smartWallet/mismatch/MismatchContext'
import { useHasAccountMismatchCallback } from 'CARFIWeb/src/features/smartWallet/mismatch/hooks'
import { createHasMismatchUtil } from 'CARFIWeb/src/features/smartWallet/mismatch/mismatch'
import { useGetCanSignPermits } from 'CARFIWeb/src/features/transactions/hooks/useGetCanSignPermits'
import { prepareSwapFormState } from 'CARFIWeb/src/features/transactions/types/transactionState'
import { getLogger, logger } from 'utilities/src/logger/logger'
import { useEvent } from 'utilities/src/react/hooks'
import { useWalletNavigation } from 'wallet/src/contexts/WalletNavigationContext'
import {
  WalletDelegationProvider,
  useGetSwapDelegationInfoForActiveAccount,
} from 'wallet/src/features/smartWallet/WalletDelegationProvider'
import { getDelegationService } from 'wallet/src/features/smartWallet/delegation'
import { useShowSwapNetworkNotification } from 'wallet/src/features/transactions/swap/hooks/useShowSwapNetworkNotification'
import { useProvider, useWalletSigners } from 'wallet/src/features/wallet/context'
import { useActiveAccount, useActiveSignerAccount } from 'wallet/src/features/wallet/hooks'
import { NativeSigner } from 'wallet/src/features/wallet/signing/NativeSigner'

// Adapts useProvider to fit CARFIWeb context requirement of returning undefined instead of null
function useWalletProvider(chainId: number): ethers.providers.JsonRpcProvider | undefined {
  return useProvider(chainId) ?? undefined
}

// Gets the signer for the active account
function useWalletSigner(): NativeSigner | undefined {
  const account = useActiveSignerAccount()
  const signerManager = useWalletSigners()
  const [signer, setSigner] = useState<NativeSigner | undefined>(undefined)
  useEffect(() => {
    setSigner(undefined) // clear signer if account changes

    if (!account) {
      return
    }

    signerManager
      .getSignerForAccount(account)
      .then(setSigner)
      .catch((error) => logger.error(error, { tags: { file: 'WalletCARFIWebContext', function: 'useWalletSigner' } }))
  }, [account, signerManager])

  return signer
}
export function WalletCARFIWebProvider({ children }: PropsWithChildren): JSX.Element {
  return (
    <MismatchContextWrapper>
      <WalletDelegationProvider>
        <WalletCARFIWebProviderInner>{children}</WalletCARFIWebProviderInner>
      </WalletDelegationProvider>
    </MismatchContextWrapper>
  )
}

// Abstracts wallet-specific transaction flow objects for usage in cross-platform flows in the `CARFIWeb` package.
function WalletCARFIWebProviderInner({ children }: PropsWithChildren): JSX.Element {
  const signer = useWalletSigner()
  const {
    navigateToTokenDetails,
    navigateToBuyOrReceiveWithEmptyWallet,
    navigateToFiatOnRamp,
    navigateToSwapFlow,
    navigateToSend,
    navigateToReceive,
    navigateToExternalProfile,
    navigateToPoolDetails,
    navigateToNftCollection,
    handleShareToken,
  } = useWalletNavigation()
  const showSwapNetworkNotification = useShowSwapNetworkNotification()

  const navigateToSwapFromCurrencyIds = useCallback(
    ({ inputCurrencyId, outputCurrencyId }: { inputCurrencyId?: string; outputCurrencyId?: string }) => {
      const initialState = prepareSwapFormState({
        inputCurrencyId,
        outputCurrencyId,
        defaultChainId: UniverseChainId.Mainnet,
      })
      navigateToSwapFlow({ initialState })
    },
    [navigateToSwapFlow],
  )

  const getHasMismatch = useHasAccountMismatchCallback()
  const isPermitMismatchUxEnabled = useFeatureFlag(FeatureFlags.EnablePermitMismatchUX)
  const getIsCARFIWebXSupported = useEvent((innerChainId?: UniverseChainId) => {
    if (isPermitMismatchUxEnabled) {
      return !getHasMismatch(innerChainId)
    }
    return true
  })

  const getCanSignPermits = useGetCanSignPermits()
  const getSwapDelegationInfo = useGetSwapDelegationInfoForActiveAccount()

  return (
    <CARFIWebProvider
      navigateToBuyOrReceiveWithEmptyWallet={navigateToBuyOrReceiveWithEmptyWallet}
      navigateToFiatOnRamp={navigateToFiatOnRamp}
      navigateToSwapFlow={navigateToSwapFromCurrencyIds}
      navigateToSendFlow={navigateToSend}
      navigateToReceive={navigateToReceive}
      navigateToTokenDetails={navigateToTokenDetails}
      navigateToExternalProfile={navigateToExternalProfile}
      navigateToNftCollection={navigateToNftCollection}
      navigateToPoolDetails={navigateToPoolDetails}
      handleShareToken={handleShareToken}
      signer={signer}
      useProviderHook={useWalletProvider}
      getIsCARFIWebXSupported={getIsCARFIWebXSupported}
      getCanSignPermits={getCanSignPermits}
      getSwapDelegationInfo={getSwapDelegationInfo}
      onSwapChainsChanged={showSwapNetworkNotification}
    >
      {children}
    </CARFIWebProvider>
  )
}

/**
 * MismatchContextWrapper -- wraps the MismatchContextProvider with the active account and default chain id
 * @param children - the children to render
 * @returns the MismatchContextProvider with the active account and default chain id
 */
const MismatchContextWrapper = React.memo(function MismatchContextWrapper({
  children,
}: PropsWithChildren): JSX.Element {
  const account = useActiveAccount() ?? undefined
  const { defaultChainId, chains, isTestnetModeEnabled } = useEnabledChainsWithConnector()
  const mismatchCallback = useMismatchCallback()
  return (
    <MismatchContextProvider
      address={account?.address}
      chainId={defaultChainId}
      mismatchCallback={mismatchCallback}
      chains={chains}
      defaultChainId={defaultChainId}
      isTestnetModeEnabled={isTestnetModeEnabled}
      onHasAnyMismatch={() => {
        // todo: implement
      }}
    >
      {children}
    </MismatchContextProvider>
  )
})

MismatchContextWrapper.displayName = 'MismatchContextWrapper'

function useMismatchCallback(): (input: { chainId: UniverseChainId; address: string }) => Promise<boolean> {
  const updateDelegatedState = useUpdateDelegatedState()
  return useEvent(
    async (input: { chainId: UniverseChainId; address: string }): Promise<boolean> =>
      createHasMismatchUtil({
        logger: getLogger(),
        delegationService: getDelegationService({
          onDelegationDetected: (payload) => {
            // update redux state
            updateDelegatedState({ chainId: String(payload.chainId), address: payload.address })
          },
        }),
        getIsAtomicBatchingSupported: async () => {
          // hardcoded to false for now
          return false
        },
      })(input),
  )
}
