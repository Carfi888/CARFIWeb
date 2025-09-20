import { useTranslation } from 'react-i18next'

export interface MenuItem {
  label: string
  href: string
  internal?: boolean
  overflow?: boolean
  closeMenu?: () => void
}

export interface MenuSection {
  title: string
  items: MenuItem[]
  closeMenu?: () => void
}

export const useMenuContent = (): MenuSection[] => {
  const { t } = useTranslation()

  return [
    {
      title: t('common.company'),
      items: [
        { label: t('common.careers'), href: 'https://careers.CARFIWeb.org/' },
        { label: t('common.blog'), href: 'https://blog.CARFIWeb.org/' },
      ],
    },
    {
      title: t('common.protocol'),
      items: [
        { label: t('common.vote'), href: 'https://vote.CARFIWebfoundation.org' },
        { label: t('common.governance'), href: 'https://CARFIWeb.org/governance' },
        { label: t('common.developers'), href: 'https://CARFIWeb.org/developers' },
      ],
    },
    {
      title: t('common.needHelp'),
      items: [
        { label: t('common.helpCenter'), href: 'https://support.CARFIWeb.org/hc/en-us' },
        { label: t('common.contactUs.button'), href: 'https://support.CARFIWeb.org/hc/en-us/requests/new' },
      ],
    },
  ]
}
