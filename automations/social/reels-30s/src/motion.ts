// Frame-driven easing helpers. Everything here is a pure function of the
// current frame so Remotion can seek to any frame in any order.

export const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

export const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export const easeOutQuint = (t: number) => 1 - Math.pow(1 - t, 5);

/** 0→1 eased progress for an animation that starts at `delay` and lasts `dur`. */
export const progress = (frame: number, delay = 0, dur = 16) =>
  easeOutCubic(clamp01((frame - delay) / Math.max(1, dur)));

/** Linear 0→1 ramp, no easing. */
export const ramp = (frame: number, delay = 0, dur = 16) =>
  clamp01((frame - delay) / Math.max(1, dur));

/** Scene exit: 1 while in view, 0 over the last `tail` frames. */
export const leave = (frame: number, duration: number, tail = 10) =>
  1 - easeInOutCubic(clamp01((frame - (duration - tail)) / Math.max(1, tail)));
