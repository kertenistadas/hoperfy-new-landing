// Usage: npx sanity exec scripts/move-leads.ts --with-user-token
//
// Copies every lead (published and drafts) from the public "production"
// dataset to the private leads dataset, keeping _id and all fields. Nothing is
// deleted from production. Prints counts only, never lead contents.
// Re-running overwrites the copies with production's version.

import { getCliClient } from 'sanity/cli'
import { LEADS_DATASET } from '../lib/sanityLeads'

type LeadDoc = { _id: string; _type: string; _rev?: string; _updatedAt?: string; [key: string]: unknown }

const LEADS = '*[_type == "lead"] | order(_id asc)'

// raw perspective, so queries return drafts as well as published documents.
const base = getCliClient({ apiVersion: '2024-01-01' }).withConfig({ perspective: 'raw', useCdn: false })
const source = base.withConfig({ dataset: 'production' })
const target = base.withConfig({ dataset: LEADS_DATASET })

/** Comparable form of a lead, without the fields Sanity rewrites on save. */
function fingerprint(doc: LeadDoc) {
  return JSON.stringify(
    Object.keys(doc)
      .filter((key) => key !== '_rev' && key !== '_updatedAt')
      .sort()
      .map((key) => [key, doc[key]]),
  )
}

async function main() {
  if (LEADS_DATASET === 'production') throw new Error('The leads dataset must not be production.')

  const datasets = await base.datasets.list()
  if (datasets.find((d) => d.name === LEADS_DATASET)?.aclMode !== 'private') {
    throw new Error(`Dataset "${LEADS_DATASET}" is missing or not private. Nothing copied.`)
  }

  const leads = await source.fetch<LeadDoc[]>(LEADS)
  if (leads.length) {
    const tx = target.transaction()
    for (const lead of leads) {
      const doc = { ...lead }
      delete doc._rev
      tx.createOrReplace(doc)
    }
    await tx.commit({ visibility: 'sync' })
  }

  const copies = new Map((await target.fetch<LeadDoc[]>(LEADS)).map((doc) => [doc._id, doc]))
  const mismatched = leads.filter((lead) => {
    const copy = copies.get(lead._id)
    return !copy || fingerprint(copy) !== fingerprint(lead)
  })

  console.log(`production: ${leads.length} leads`)
  console.log(`${LEADS_DATASET}: ${copies.size} leads`)
  console.log(`missing or different in ${LEADS_DATASET}: ${mismatched.length}`)
  if (mismatched.length || copies.size !== leads.length) process.exit(1)
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : 'Copy failed')
  process.exit(1)
})
