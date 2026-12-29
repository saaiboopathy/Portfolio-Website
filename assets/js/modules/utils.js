export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
export const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
