declare module "canvas-confetti" {
  type ConfettiOptions = Record<string, unknown>;

  function confetti(options?: ConfettiOptions): Promise<null> | null;

  export default confetti;
}
