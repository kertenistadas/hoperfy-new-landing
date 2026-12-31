/**
 * Leads hold personal data, so they live in their own private Sanity dataset
 * and never in the public "production" dataset. Reading or writing it needs
 * the server-side SANITY_API_TOKEN: do not use it from client components.
 */
export const LEADS_DATASET = process.env.SANITY_LEADS_DATASET ?? 'leads'
