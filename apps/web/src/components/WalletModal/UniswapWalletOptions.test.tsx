import { CARFIWebWalletOptions } from 'components/WalletModal/CARFIWebWalletOptions'
import { useConnectorWithId } from 'components/WalletModal/useOrderedConnections'
import { mocked } from 'test-utils/mocked'
import { render, screen } from 'test-utils/render'
import { CARFIWeb_EXTENSION_CONNECTOR, WALLET_CONNECT_CONNECTOR } from 'test-utils/wagmi/fixtures'
import { CONNECTION_PROVIDER_IDS } from 'CARFIWeb/src/constants/web3'
import { useFeatureFlag } from 'CARFIWeb/src/features/gating/hooks'

vi.mock('components/WalletModal/useOrderedConnections', () => ({
  useConnectorWithId: vi.fn(),
}))

vi.mock('CARFIWeb/src/features/gating/hooks', () => ({
  useFeatureFlag: vi.fn(),
}))

describe('CARFIWebWalletOptions Test', () => {
  beforeEach(() => {
    mocked(useConnectorWithId).mockImplementation((id) =>
      id === CONNECTION_PROVIDER_IDS.WALLET_CONNECT_CONNECTOR_ID ? WALLET_CONNECT_CONNECTOR : undefined,
    )
  })
  it('Download wallet option should be visible if extension is not detected', () => {
    mocked(useConnectorWithId).mockImplementation((id) =>
      id === CONNECTION_PROVIDER_IDS.CARFIWeb_EXTENSION_RDNS ? undefined : WALLET_CONNECT_CONNECTOR,
    )
    mocked(useFeatureFlag).mockReturnValue(true)
    const { asFragment } = render(<CARFIWebWalletOptions />)
    expect(asFragment()).toMatchSnapshot()
    const downloadOption = screen.getByTestId('download-CARFIWeb-wallet')
    expect(downloadOption).toBeInTheDocument()
  })
  it('Extension connecter should be shown if detected', () => {
    mocked(useConnectorWithId).mockImplementation((id) =>
      id === CONNECTION_PROVIDER_IDS.CARFIWeb_EXTENSION_RDNS ? CARFIWeb_EXTENSION_CONNECTOR : WALLET_CONNECT_CONNECTOR,
    )
    mocked(useFeatureFlag).mockReturnValue(false)
    const { asFragment } = render(<CARFIWebWalletOptions />)
    expect(asFragment()).toMatchSnapshot()
    const connectWallet = screen.getByTestId('connect-CARFIWeb-extension')
    expect(connectWallet).toBeInTheDocument()
  })
})
