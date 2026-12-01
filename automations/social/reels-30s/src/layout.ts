// Fixed vertical layout for a 1080x1920 Reels canvas.
// Safe zones: Instagram / Facebook Reels UI covers roughly the top 120px and
// the bottom 300px (caption, profile, action buttons), so all text lives
// between y=110 and y=1600.

export const L = {
  width: 1080,
  height: 1920,
  margin: 72,
  contentWidth: 1080 - 72 * 2,

  // Top brand bar
  topBarY: 104,

  // Headline block (bottom-anchored)
  headBottom: 556,

  // Photo band
  bandY: 620,
  bandH: 760,

  // Content under the band
  contentTop: 1420,
  contentBottom: 1600,
};
