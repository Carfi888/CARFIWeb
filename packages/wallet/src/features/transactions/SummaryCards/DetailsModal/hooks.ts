import { SharedEventName } from '@CARFIWeb/analytics-events'
import { useCallback } from 'react'
import { CurrencyInfo } from 'CARFIWeb/src/features/dataApi/types'
import { useLocalizationContext } from 'CARFIWeb/src/features/language/LocalizationContext'
import { ElementName, ModalName } from 'CARFIWeb/src/features/telemetry/constants'
import { sendAnalyticsEvent } from 'CARFIWeb/src/features/telemetry/send'
import { ValueType } from 'CARFIWeb/src/features/tokens/getCurrencyAmount'
import { useCurrencyInfo } from 'CARFIWeb/src/features/tokens/useCurrencyInfo'
import { isCARFIWebX } from 'CARFIWeb/src/features/transactions/swap/utils/routing'
import { TransactionDetails, isFinalizedTx } from 'CARFIWeb/src/features/transactions/types/transactionDetails'
import { buildCurrencyId, buildNativeCurrencyId } from 'CARFIWeb/src/utils/currencyId'
import { isWeb } from 'utilities/src/platform'
import { useWalletNavigation } from 'wallet/src/contexts/WalletNavigationContext'
import { useFormattedCurrencyAmountAndUSDValue } from 'wallet/src/features/transactions/SummaryCards/DetailsModal/utils'

export function useNetworkFee(transactionDetails: TransactionDetails): {
  value: string
  amount: string
} {
  const formatter = useLocalizationContext()

  const currencyId = transactionDetails.networkFee
    ? buildCurrencyId(transactionDetails.chainId, transactionDetails.networkFee.tokenAddress)
    : buildNativeCurrencyId(transactionDetails.chainId)
  const currencyInfo = useCurrencyInfo(currencyId)

  const currencyAmountRaw =
    transactionDetails.networkFee?.quantity != null
      ? transactionDetails.networkFee.quantity
      : isFinalizedTx(transactionDetails)
        ? '0'
        : undefined

  return useFormattedCurrencyAmountAndUSDValue({
    currency: currencyInfo?.currency,
    currencyAmountRaw,
    valueType: ValueType.Exact,
    formatter,
    isApproximateAmount: false,
    isCARFIWebX: isCARFIWebX(transactionDetails),
  })
}

export function useTokenDetailsNavigation(currency: Maybe<CurrencyInfo>, onClose?: () => void): () => void {
  const { navigateToTokenDetails } = useWalletNavigation()

  return useCallback(() => {
    if (currency) {
      sendAnalyticsEvent(SharedEventName.ELEMENT_CLICKED, {
        element: ElementName.TokenItem,
        modal: ModalName.TransactionDetails,
      })

      navigateToTokenDetails(currency.currencyId)
      if (!isWeb) {
        onClose?.()
      }
    }
  }, [currency, navigateToTokenDetails, onClose])
}
