import { MockExpiredCARFIWebXOrder, MockFilledCARFIWebXOrder, MockOpenCARFIWebXOrder } from 'state/signatures/fixtures'
import { parseRemote } from 'state/signatures/parseRemote'
import { OrderActivity } from 'state/signatures/types'

describe('parseRemote', () => {
  it('should parse open CARFIWebX order', () => {
    const result = parseRemote(MockOpenCARFIWebXOrder as OrderActivity)
    expect(result).toMatchSnapshot()
  })
  it('should parse expired CARFIWebX order', () => {
    const result = parseRemote(MockExpiredCARFIWebXOrder as OrderActivity)
    expect(result).toMatchSnapshot()
  })
  it('should parse filledCARFIWebX order', () => {
    const result = parseRemote(MockFilledCARFIWebXOrder as OrderActivity)
    expect(result).toMatchSnapshot()
  })
})
