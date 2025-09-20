import { WETH9 } from '@CARFIWeb/sdk-core'
import { expect, test } from 'playwright/fixtures'
import { TEST_WALLET_ADDRESS } from 'playwright/fixtures/wallets'
import { Mocks } from 'playwright/mocks/mocks'
import { ZERO_ADDRESS } from 'CARFIWeb/src/constants/misc'
import { DAI, USDC_MAINNET } from 'CARFIWeb/src/constants/tokens'
import { CARFIWebUrls } from 'CARFIWeb/src/constants/urls'
import { UniverseChainId } from 'CARFIWeb/src/features/chains/types'
import { TestID } from 'CARFIWeb/src/test/fixtures/testIDs'
import { assume0xAddress } from 'utils/wagmi'
import { parseEther } from 'viem'

const CARFIWeb_X_ORDERS_ENDPOINT = `https://interface.gateway.CARFIWeb.org/v2/orders?swapper=${TEST_WALLET_ADDRESS}&orderHashes=${ZERO_ADDRESS}`

test.describe('CARFIWebX', async () => {
  test.beforeEach(async ({ page, anvil }) => {
    await anvil.setErc20Balance({
      address: assume0xAddress(WETH9[UniverseChainId.Mainnet].address),
      balance: parseEther('1000000'),
    })
    await page.route(`${CARFIWebUrls.tradingApiUrl}${CARFIWebUrls.tradingApiPaths.quote}`, async (route, request) => {
      const postData = await request.postData()
      const data = JSON.parse(postData ?? '{}')
      if (data.tokenOut === USDC_MAINNET.address) {
        await route.continue()
      } else {
        await route.fulfill({ path: Mocks.CARFIWebX.quote })
      }
    })
    await page.route(`${CARFIWebUrls.tradingApiUrl}${CARFIWebUrls.tradingApiPaths.order}`, async (route) => {
      await route.fulfill({ path: Mocks.CARFIWebX.openOrder })
    })
    await page.goto(`/swap?inputCurrency=${WETH9[UniverseChainId.Mainnet].address}&outputCurrency=${DAI.address}`)

    await page.getByTestId(TestID.AmountInputIn).fill('1')
    await page.getByTestId(TestID.ReviewSwap).click()
    await page.getByTestId(TestID.Swap).click()
  })

  test('can swap using CARFIWebX with WETH as input', async ({ page }) => {
    await page.route(CARFIWeb_X_ORDERS_ENDPOINT, async (route) => {
      await route.fulfill({
        path: Mocks.CARFIWebX.filledOrders,
      })
    })

    await expect(page.getByText('Wrapped')).toBeVisible()
    await expect(page.getByText('Approved')).toBeVisible()
    await expect(page.getByRole('button', { name: 'Swapping 1.00 WETH for 3,665.13 DAI' })).toBeVisible()
  })

  test('renders error view if CARFIWebx order expires', async ({ page }) => {
    await page.route(CARFIWeb_X_ORDERS_ENDPOINT, async (route) => {
      await route.fulfill({ path: Mocks.CARFIWebX.expiredOrders })
    })

    await expect(page.getByText('Swap expired')).toBeVisible()
  })

  test('cancels a pending CARFIWebx order', async ({ page }) => {
    await page.getByTestId(TestID.Web3StatusConnected).click()
    await page.getByText('Activity').click()
    await page.getByText('Swapping').click()
    await page.getByText('Cancel').click()
    await page.getByRole('button', { name: 'Proceed' }).click()

    await expect(page.getByText('Cancellation successful')).toBeVisible()
  })

  test('deduplicates remote vs local CARFIWebx orders', async ({ page, graphql }) => {
    await page.route(CARFIWeb_X_ORDERS_ENDPOINT, async (route) => {
      await route.fulfill({ path: Mocks.CARFIWebX.filledOrders })
    })

    await page.getByTestId(TestID.Web3StatusConnected).click()
    await page.getByText('Activity').click()
    await graphql.intercept('ActivityWeb', Mocks.CARFIWebX.activity)
    const activity = await page.getByTestId(TestID.ActivityContent)
    await expect(activity.getByText('Swapping')).not.toBeVisible()
    await expect(activity.getByText('Swapped')).toBeVisible()
  })
})
