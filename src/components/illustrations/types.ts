/** Shared props for the onboarding SVG illustrations. */
export interface IllustrationProps {
  /** Rendered width in px. Height scales to preserve the aspect ratio. */
  width?: number;
}

/** Native aspect ratio all illustrations are drawn to (viewBox 280 x 240). */
export const ILLUSTRATION_RATIO = 240 / 280;
