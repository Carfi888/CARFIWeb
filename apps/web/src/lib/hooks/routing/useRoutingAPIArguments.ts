import { SkipToken, skipToken } from '@reduxjs/toolkit/query/react'
import { useIsCARFIWebXSupportedChain } from 'hooks/useIsCARFIWebXSupportedChain'
import {
  createGetRoutingAPIArguments,
  validateRoutingAPIInput,
  type RoutingAPIInput,
} from 'lib/hooks/routing/createGetRoutingAPIArguments'
import { useMemo } from 'react'
import { GetQuoteArgs } from 'state/routing/types'
import { FeatureFlags } from 'CARFIWeb/src/features/gating/flags'
import { useFeatureFlag } from 'CARFIWeb/src/features/gating/hooks'
import { useIsMismatchAccountQuery } from 'CARFIWeb/src/features/smartWallet/mismatch/hooks'
import { useCARFIWebXPriorityOrderFlag } from 'CARFIWeb/src/features/transactions/swap/utils/protocols'

/**
 * Returns query arguments for the Routing API query or undefined if the
 * query should be skipped. Input arguments do not need to be memoized, as they will
 * be destructured.
 */
export function useRoutingAPIArguments(input: RoutingAPIInput): GetQuoteArgs | SkipToken {
  const isCARFIWebXSupportedChain = useIsCARFIWebXSupportedChain(input.tokenIn?.chainId)
  const isPriorityOrdersEnabled = useCARFIWebXPriorityOrderFlag(input.tokenIn?.chainId)
  const isDutchV3Enabled = useFeatureFlag(FeatureFlags.ArbitrumDutchV3)
  const isMismatchedAccount = useIsMismatchAccountQuery({ chainId: input.tokenIn?.chainId })
  // if there is a mismatched account, we want to disable CARFIWebX
  const canUseCARFIWebX = isCARFIWebXSupportedChain && !isMismatchedAccount.data

  const getRoutingAPIArguments = useMemo(
    () =>
      createGetRoutingAPIArguments({
        canUseCARFIWebX,
        isPriorityOrdersEnabled,
        isDutchV3Enabled,
      }),
    [canUseCARFIWebX, isPriorityOrdersEnabled, isDutchV3Enabled],
  )

  const { tokenIn, tokenOut, amount, account, routerPreference, protocolPreferences, tradeType } = input

  const inputValidated = validateRoutingAPIInput(input)

  return useMemo(() => {
    if (!inputValidated) {
      return skipToken
    }
    return getRoutingAPIArguments({
      account,
      tokenIn,
      tokenOut,
      amount,
      tradeType,
      routerPreference,
      protocolPreferences,
    })
  }, [
    getRoutingAPIArguments,
    tokenIn,
    tokenOut,
    amount,
    account,
    routerPreference,
    protocolPreferences,
    tradeType,
    inputValidated,
  ])
}
