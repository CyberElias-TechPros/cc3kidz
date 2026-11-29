// The conservation circuit — the ordered road every soul walks:
// new decision → contacted → visited → placed in a cell → Foundation School → grounded.
// The pipeline moves forward only; a soul is never demoted.
export const CONVERT_STAGES = ['new', 'contacted', 'visited', 'placed', 'enrolled', 'grounded'] as const
export type ConvertStage = typeof CONVERT_STAGES[number]

export function stageIndex(s: string): number {
  return CONVERT_STAGES.indexOf(s as ConvertStage)
}

export function isForwardMove(from: string, to: string): boolean {
  const a = stageIndex(from), b = stageIndex(to)
  if (a < 0 || b < 0) return false
  return b >= a
}

export function nextStage(s: string): ConvertStage | null {
  const i = stageIndex(s)
  if (i < 0 || i >= CONVERT_STAGES.length - 1) return null
  return CONVERT_STAGES[i + 1]
}
