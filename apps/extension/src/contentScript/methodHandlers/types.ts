import { DappResponseType } from 'CARFIWeb/src/features/dappRequests/types'

export type PendingResponseInfo = {
  type: DappResponseType
  source: MessageEventSource | null
}
