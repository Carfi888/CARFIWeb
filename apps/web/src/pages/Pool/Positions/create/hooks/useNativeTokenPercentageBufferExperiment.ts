import { Experiments, NativeTokenPercentageBufferProperties } from 'CARFIWeb/src/features/gating/experiments'
import { useExperimentValue } from 'CARFIWeb/src/features/gating/hooks'

export function useNativeTokenPercentageBufferExperiment(): number {
  const bufferSize = useExperimentValue({
    experiment: Experiments.NativeTokenPercentageBuffer,
    param: NativeTokenPercentageBufferProperties.BufferSize,
    defaultValue: 1,
  })

  return bufferSize
}
