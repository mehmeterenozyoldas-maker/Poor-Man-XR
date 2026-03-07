export interface SimulationParams {
  n: number;
  m: number;
  vibrationStrength: number;
  particleCount: number;
  damping: number;
}

export const DEFAULT_PARAMS: SimulationParams = {
  n: 3,
  m: 5,
  vibrationStrength: 15,
  particleCount: 15000,
  damping: 0.1, // Visual trail effect
};
