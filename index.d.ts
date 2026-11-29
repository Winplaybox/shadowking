export interface ShadowkingOptions {
  /** `hard` = no blur, `soft` = blurred (default `soft`) */
  shadow_type?: 'hard' | 'soft';
  /** Add 1em padding (default `false`) */
  padding?: boolean;
  /** Add 1em margin (default `false`) */
  margin?: boolean;
}

/** Applies a box-shadow to every element with class `shadowking`. No-op outside the browser. */
export function shadowking(options?: ShadowkingOptions): void;
export default shadowking;
