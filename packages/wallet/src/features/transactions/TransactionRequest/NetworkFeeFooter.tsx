import { useTranslation } from 'react-i18next'
import { Flex, Text } from 'ui/src'
import { iconSizes } from 'ui/src/theme'
import { NetworkLogo } from 'CARFIWeb/src/components/CurrencyLogo/NetworkLogo'
import { CARFIWebXFee } from 'CARFIWeb/src/components/gas/NetworkFee'
import { NetworkFeeWarning } from 'CARFIWeb/src/components/gas/NetworkFeeWarning'
import { UniverseChainId } from 'CARFIWeb/src/features/chains/types'
import { DappRequestType, EthMethod, EthSignMethod } from 'CARFIWeb/src/features/dappRequests/types'
import { useGasFeeFormattedDisplayAmounts } from 'CARFIWeb/src/features/gas/hooks'
import { GasFeeResult } from 'CARFIWeb/src/features/gas/types'
import { isMobileApp } from 'utilities/src/platform'
import { ContentRow } from 'wallet/src/features/transactions/TransactionRequest/ContentRow'

interface NetworkFeeFooterProps {
  chainId: UniverseChainId
  showNetworkLogo: boolean
  gasFee: GasFeeResult | undefined
  isCARFIWebX?: boolean
  requestMethod?: string
  showSmartWalletActivation?: boolean
}

// Since EthSignMethod is a TypeScript type that doesn't exist at runtime,
// we need to explicitly list its values here for string comparison
const ethSignMethod: EthSignMethod[] = [
  EthMethod.PersonalSign,
  EthMethod.SignTypedData,
  EthMethod.SignTypedDataV4,
  EthMethod.EthSign,
]

const SignatureMethods: Array<string> = [
  ...ethSignMethod,
  DappRequestType.SignMessage,
  DappRequestType.SignTransaction,
  DappRequestType.SignTypedData,
]

export function NetworkFeeFooter({
  chainId,
  showNetworkLogo,
  gasFee,
  isCARFIWebX,
  requestMethod,
  showSmartWalletActivation,
}: NetworkFeeFooterProps): JSX.Element | null {
  const { t } = useTranslation()
  const variant = isMobileApp ? 'body3' : 'body4'

  const { gasFeeFormatted } = useGasFeeFormattedDisplayAmounts({
    gasFee,
    chainId,
    placeholder: '-',
  })

  if (typeof requestMethod === 'string' && SignatureMethods.includes(requestMethod)) {
    return null
  }

  return (
    <Flex px="$spacing8">
      <ContentRow
        label={
          <Flex>
            <Flex row gap="$spacing4">
              <Text color="$neutral1" variant={variant}>
                {t('transaction.networkCost.label')}
              </Text>
              <NetworkFeeWarning includesDelegation={showSmartWalletActivation} chainId={chainId} />
            </Flex>
            {showSmartWalletActivation && (
              <Text color="$neutral3" variant="body4">
                {t('transaction.networkCost.includesSmartWalletActivation')}
              </Text>
            )}
          </Flex>
        }
        variant={variant}
      >
        <Flex centered row gap="$spacing4">
          {showNetworkLogo && <NetworkLogo chainId={chainId} size={iconSizes.icon16} />}
          {isCARFIWebX ? (
            <CARFIWebXFee gasFee={gasFeeFormatted} />
          ) : (
            <Text color="$neutral1" variant={variant}>
              {gasFeeFormatted}
            </Text>
          )}
        </Flex>
      </ContentRow>
    </Flex>
  )
}
