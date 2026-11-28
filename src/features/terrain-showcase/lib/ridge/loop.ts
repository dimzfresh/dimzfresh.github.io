export type FrameLoop = {
  wake(): void;
  stop(): void;
};

export function createFrameLoop(step: (now: number) => boolean, canRun: () => boolean): FrameLoop {
  let pendingId = 0;
  let stepsNext = 0;
  let inStep = false;
  let wokeInStep = false;

  function frame(now: number): void {
    pendingId = 0;
    const steps = stepsNext;
    stepsNext = 0;
    if (!canRun()) return;
    for (let k = 0; k < steps; k++) {
      inStep = true;
      wokeInStep = false;
      const keepGoing = step(now);
      inStep = false;
      // пробуждение изнутри шага добавляет шаг за кадр: на этом темпе настроены инерция и покачивание
      if (wokeInStep) stepsNext++;
      if (keepGoing) stepsNext++;
    }
    if (stepsNext) pendingId = requestAnimationFrame(frame);
  }

  return {
    wake() {
      if (inStep) {
        wokeInStep = true;
        return;
      }
      if (pendingId) return;
      stepsNext = 1;
      pendingId = requestAnimationFrame(frame);
    },
    stop() {
      if (pendingId) cancelAnimationFrame(pendingId);
      pendingId = 0;
      stepsNext = 0;
    },
  };
}
