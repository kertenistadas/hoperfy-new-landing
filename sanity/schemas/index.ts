import hero from './hero'
import product from './product'
import testimonial from './testimonial'
import socialProof from './socialProof'
import legalPage from './legalPage'
import page from './page'
import navCategory from './navCategory'
import footerCategory from './footerCategory'
import blogCategory from './blogCategory'
import blogPost from './blogPost'
import comparison from './comparison'
import caseStudy from './caseStudy'
import pricing from './pricing'
import lead from './lead'
import event from './event'
import eventCategory from './eventCategory'
import eventCity from './eventCity'
import eventCountry from './eventCountry'

// Content types, stored in the public "production" dataset. Leads are kept out
// on purpose: they contain personal data and live in the private dataset.
export const schemaTypes = [hero, product, testimonial, socialProof, legalPage, page, navCategory, footerCategory, blogCategory, blogPost, comparison, caseStudy, pricing, event, eventCategory, eventCity, eventCountry]

export const leadSchemaTypes = [lead]
