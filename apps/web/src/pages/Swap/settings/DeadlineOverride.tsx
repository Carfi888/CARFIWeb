import type { TransactionSettingConfig } from 'CARFIWeb/src/features/transactions/components/settings/types'
import { Deadline } from 'CARFIWeb/src/features/transactions/swap/components/SwapFormSettings/settingsConfigurations/deadline/Deadline/Deadline'

// default deadline setting is overridden to use a custom title
export const DeadlineOverride: TransactionSettingConfig = {
  ...Deadline,
  renderTitle: (t) => t('swap.deadline.settings.title'),
}
