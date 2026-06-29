import type React from 'react';
import type { IllustrationProps } from '@/components/illustrations';

/** A single onboarding slide's content. */
export interface OnboardingSlideData {
  key: string;
  title: string;
  description: string;
  Illustration: React.FC<IllustrationProps>;
}
