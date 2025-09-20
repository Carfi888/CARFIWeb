import { LiquidityModalHeader } from 'components/Liquidity/LiquidityModalHeader'
import { WebCARFIWebProvider } from 'components/Web3Provider/WebCARFIWebContext'
import { ExternalWalletProvider } from 'features/wallet/providers/ExternalWalletProvider'
import { act, fireEvent, render } from 'test-utils/render'
import { TransactionSettingsContextProvider } from 'CARFIWeb/src/features/transactions/components/settings/contexts/TransactionSettingsContext'
import { TransactionSettingKey } from 'CARFIWeb/src/features/transactions/components/settings/slice'

describe('LiquidityModalHeader', () => {
  it('should render with given title and call close callback', () => {
    const onClose = vi.fn()
    const { getByText, getByTestId } = render(
      <ExternalWalletProvider>
        <WebCARFIWebProvider>
          <TransactionSettingsContextProvider settingKey={TransactionSettingKey.Swap}>
            <LiquidityModalHeader title="Test Title" closeModal={onClose} />
          </TransactionSettingsContextProvider>
        </WebCARFIWebProvider>
      </ExternalWalletProvider>,
    )
    expect(getByText('Test Title')).toBeInTheDocument()
    expect(onClose).not.toHaveBeenCalled()
    act(() => {
      fireEvent(getByTestId('LiquidityModalHeader-close'), new MouseEvent('click', { bubbles: true }))
    })
    expect(onClose).toHaveBeenCalled()
  })
})
