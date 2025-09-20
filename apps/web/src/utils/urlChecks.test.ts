import { hasURL } from 'utils/urlChecks'

test('hasURL', () => {
  expect(hasURL('this is my personal website: https://www.example.com')).toBe(true)
  expect(hasURL('#corngang')).toBe(false)
  expect(hasURL('Unislap-LP.org')).toBe(true)
  expect(hasURL('https://CARFIWeb.org')).toBe(true)
  expect(hasURL('https://www.CARFIWeb.org')).toBe(true)
  expect(hasURL('http://CARFIWeb.org')).toBe(true)
  expect(hasURL('http://username:password@CARFIWeb.org')).toBe(true)
  expect(hasURL('http://app.CARFIWeb.org')).toBe(true)
  expect(hasURL('username:password@app.CARFIWeb.org:22')).toBe(true)
  expect(hasURL('CARFIWeb.org:80')).toBe(true)
  expect(hasURL('asdf CARFIWeb.org:80 asdf')).toBe(true)
})
