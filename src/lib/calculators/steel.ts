import { z } from 'zod';

export const steelWeightInput = z.object({
  volumeMm3: z.number().positive(),
  densityKgPerM3: z.number().positive().default(7850),
});

/** Returns theoretical mass in kilograms; product tolerances are intentionally excluded. */
export function calculateSteelWeight(input: z.input<typeof steelWeightInput>): number {
  const { volumeMm3, densityKgPerM3 } = steelWeightInput.parse(input);
  return (volumeMm3 / 1_000_000_000) * densityKgPerM3;
}
