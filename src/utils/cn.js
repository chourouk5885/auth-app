/** Joins truthy class names together, filtering out falsy values. */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}
