/**
 * The live idle: a slow, constant-speed float that never stops and never reaches the edge of the picture.
 * A sine would stall at each end (the frame freezes for a beat); this is a triangle, so the picture keeps
 * travelling at ~0.5 px a frame all the way through a hold and only turns around.
 */
export const float = (f: number, from: number, amp = 26, period = 180) => {
  const x = (f - from) / period;
  const q = ((x % 1) + 1) % 1;
  const tri = q < 0.25 ? 4 * q : q < 0.75 ? 2 - 4 * q : 4 * q - 4;
  return amp * tri;
};
