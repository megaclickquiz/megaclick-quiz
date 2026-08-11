declare module "canvas-confetti" {
  type ConfettiOptions = {
    particleCount?: number;
    angle?: number;
    spread?: number;
    startVelocity?: number;
    decay?: number;
    gravity?: number;
    drift?: number;
    ticks?: number;
    origin?: {
      x?: number;
      y?: number;
    };
    scalar?: number;
    zIndex?: number;
    colors?: string[];
    shapes?: string[];
    disableForReducedMotion?: boolean;
  };

  type ConfettiResult = {
    reset: () => void;
  };

  const confetti: (
    options?: ConfettiOptions
  ) => Promise<ConfettiResult>;

  export default confetti;
}
