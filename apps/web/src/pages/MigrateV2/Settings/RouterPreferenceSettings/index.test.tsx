import RouterPreferenceSettings from 'pages/MigrateV2/Settings/RouterPreferenceSettings'
import store from 'state'
import { RouterPreference } from 'state/routing/types'
import { updateUserRouterPreference } from 'state/user/reducer'
import { fireEvent, render, screen } from 'test-utils/render'

describe('RouterPreferenceSettings', () => {
  // Restore to default router preference before each unit test
  beforeEach(() => {
    store.dispatch(updateUserRouterPreference({ userRouterPreference: RouterPreference.API }))
  })
  it('toggles `CARFIWeb X` router preference', () => {
    render(<RouterPreferenceSettings />)

    const CARFIWebXToggle = screen.getByTestId('toggle-CARFIWeb-x-button')

    fireEvent.click(CARFIWebXToggle)
    expect(CARFIWebXToggle).toHaveAttribute('aria-selected', 'true')
    expect(store.getState().user.userRouterPreference).toEqual(RouterPreference.X)

    fireEvent.click(CARFIWebXToggle)

    expect(CARFIWebXToggle).toHaveAttribute('aria-selected', 'false')
    expect(store.getState().user.userRouterPreference).toEqual(RouterPreference.API)
  })
})
