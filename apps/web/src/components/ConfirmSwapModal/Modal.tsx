import { AutoColumn } from 'components/deprecated/Column'
import styled from 'lib/styled-components'
import { PropsWithChildren } from 'react'
import { Modal } from 'CARFIWeb/src/components/modals/Modal'
import Trace from 'CARFIWeb/src/features/telemetry/Trace'
import { ModalName } from 'CARFIWeb/src/features/telemetry/constants'

const Content = styled(AutoColumn)`
  background-color: ${({ theme }) => theme.surface1};
  width: 100%;
  padding: 8px;
  gap: 12px;
`

export function SwapModal({
  children,
  onDismiss,
}: PropsWithChildren<{
  onDismiss: () => void
}>) {
  return (
    <Trace modal={ModalName.ConfirmSwap}>
      <Modal name={ModalName.SwapReview} isModalOpen onClose={onDismiss} padding={0}>
        <Content>{children}</Content>
      </Modal>
    </Trace>
  )
}
