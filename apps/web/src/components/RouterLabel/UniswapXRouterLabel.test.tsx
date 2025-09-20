import CARFIWebXRouterLabel from 'components/RouterLabel/CARFIWebXRouterLabel'
import { mocked } from 'test-utils/mocked'
import { render, screen } from 'test-utils/render'
import { v4 as uuid } from 'uuid'

vi.mock('uuid')

describe('CARFIWebXRouterLabel', () => {
  it('matches snapshot', () => {
    mocked(uuid).mockReturnValue('test-id')
    const { asFragment } = render(<CARFIWebXRouterLabel>test router label</CARFIWebXRouterLabel>)
    expect(screen.getByText('test router label')).toBeInTheDocument()
    expect(asFragment()).toMatchSnapshot()
  })
})
