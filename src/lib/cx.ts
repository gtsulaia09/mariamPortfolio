/** Join class names, skipping falsy values. */
export const cx = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(' ')

/** Attributes for links that leave the site. */
export function externalProps(href: string | undefined) {
  if (href && /^https?:\/\//.test(href)) return { target: '_blank', rel: 'noopener noreferrer' }
  return {}
}
