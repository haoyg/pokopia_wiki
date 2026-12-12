import habitatsJson from '@/data/habitats.json'

/**
 * The typed shape of the habitat records in src/data/habitats.json.
 *
 * The JSON file is the source of truth; this module only gives the pages a
 * type to read against. The records were rebuilt from the source-checked
 * Pokédex and the community habitat index, so they carry the habitat name,
 * the fair-use image credit and the list of Pokémon the Pokédex records for
 * that habitat - and nothing else. A record has no difficulty rating, no
 * unlock condition, no weather window and no route notes, because no source
 * publishes them.
 *
 * The indexing fields are optional on purpose: a habitat record that has not
 * been reviewed against a source stays out of the index, and
 * isIndexableDatabaseEntry() is what decides that.
 */

export type DatabaseSource = {
  url?: string | null
  type?: string | null
  label?: string | null
}

export interface HabitatRecord {
  id: string
  name: string
  slug: string
  description: string
  overview: string
  pokemon_slugs: string[]
  data_status?: string
  data_status_note?: string
  index_status?: string
  updated_at?: string
  verified_at?: string
  verification_status?: string
  sources?: DatabaseSource[]
  image_url: string
  image_alt: string
  image_rights_status: string
  image_source: string
  image_source_url: string
  image_rights_reviewed_at: string
  image_usage_basis: string
  image_original_media: string
  image_license_note: string
}

export const habitatRecords = habitatsJson as HabitatRecord[]
