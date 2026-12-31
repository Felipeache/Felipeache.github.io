import { useEffect, useLayoutEffect } from 'react';

/** useLayoutEffect in the browser; nothing to lay out while pre-rendering. */
export const useClientLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
