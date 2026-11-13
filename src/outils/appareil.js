// Détection des tablettes (iPad, y compris iPadOS qui se présente comme un Mac tactile,
// tablettes Android, autres tablettes). Les téléphones et les ordinateurs sont exclus.
export const estTablette = (() => {
  const ua = navigator.userAgent || ''
  const iPad = /iPad/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  const androidTablette = /Android/i.test(ua) && !/Mobile/i.test(ua)
  const autres = /Tablet|PlayBook|Silk|Kindle/i.test(ua)
  return iPad || androidTablette || autres
})()
