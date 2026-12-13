import guides from '@/data/guides.json'

/**
 * The material guides are the pages that answer "where do I get X" for the
 * things a habitat is built from. The habitat pages list their build
 * requirements by name, and this map resolves those names to the guide that
 * covers the material.
 *
 * The Habitat Dex and the material list spell some of the same items
 * differently — "Balloon" against "Balloons" — so the lookup tries the name
 * as written and then the name without a trailing plural.
 */

interface MaterialGuide {
  slug: string
  material_slug: string
  material_name: string
}

function normalize(value: string) {
  return String(value)
    .toLowerCase()
    .replace(/&#x27;/g, "'")
    .replace(/&#8217;/g, "'")
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

const materialGuides = (guides as unknown as Array<
  Partial<MaterialGuide> & { material_slug?: string }
>).filter((guide): guide is MaterialGuide => Boolean(guide.material_slug && guide.material_name))

const guideByMaterialName = new Map<string, string>()
for (const guide of materialGuides) {
  const key = normalize(guide.material_name)
  if (key && !guideByMaterialName.has(key)) {
    guideByMaterialName.set(key, guide.slug)
  }
}

/**
 * The guide that covers a build requirement, or undefined when the material
 * has no page of its own.
 */
export function materialGuideFor(item: string): string | undefined {
  const key = normalize(item)
  if (!key) return undefined
  const direct = guideByMaterialName.get(key)
  if (direct) return direct
  const singular = key.replace(/s$/, '')
  if (singular !== key) {
    const match = guideByMaterialName.get(singular)
    if (match) return match
  }
  for (const [name, slug] of guideByMaterialName) {
    if (name.replace(/s$/, '') === singular) return slug
  }
  return undefined
}

export const materialGuideCount = materialGuides.length
