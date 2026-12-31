import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { leadSchemaTypes, schemaTypes } from './sanity/schemas'

export default defineConfig([
  {
    name: 'hoperfy',
    title: 'Hoperfy CMS',
    // With several workspaces each one needs a basePath. This one matches the
    // route the Studio is embedded at (app/studio).
    basePath: '/studio',

    projectId: '2p72wli5',
    dataset: 'production',

    plugins: [
      structureTool({
        structure: (S) =>
          S.list()
            .title('Content')
            .items([
              S.listItem()
                .title('Hero')
                .child(S.document().schemaType('hero').documentId('hero')),
              S.divider(),
              S.listItem()
                .title('Pricing')
                .child(S.documentTypeList('pricing').title('Pricing')),
              S.divider(),
              S.documentTypeListItem('product').title('Products'),
              S.documentTypeListItem('testimonial').title('Testimonials'),
              S.documentTypeListItem('socialProof').title('Social Proof'),
              S.divider(),
              S.documentTypeListItem('legalPage').title('Legal Pages'),
              S.divider(),
              S.documentTypeListItem('page').title('Custom Pages'),
              S.divider(),
              S.documentTypeListItem('blogCategory').title('Blog Categories'),
              S.documentTypeListItem('blogPost').title('Blog Posts'),
              S.documentTypeListItem('comparison').title('Comparisons'),
              S.divider(),
              S.documentTypeListItem('caseStudy').title('Case Studies'),
              S.divider(),
              S.documentTypeListItem('navCategory').title('Navigation Categories'),
              S.divider(),
              S.documentTypeListItem('footerCategory').title('Footer Categories'),
              S.divider(),
              S.listItem()
                .title('Events Directory')
                .child(
                  S.list()
                    .title('Events Directory')
                    .items([
                      S.documentTypeListItem('event').title('Events'),
                      S.documentTypeListItem('eventCategory').title('Categories'),
                      S.documentTypeListItem('eventCity').title('Cities'),
                      S.documentTypeListItem('eventCountry').title('Countries'),
                    ]),
                ),
            ]),
      }),
      visionTool(),
    ],

    schema: {
      types: schemaTypes,
    },
  },
  {
    name: 'leads',
    title: 'Leads',
    basePath: '/leads',

    projectId: '2p72wli5',
    // Private dataset: leads contain personal data. Same as LEADS_DATASET in
    // lib/sanityLeads.ts, which the signup route writes to.
    dataset: 'leads',

    plugins: [
      structureTool({
        structure: (S) =>
          S.list()
            .title('Leads')
            .items([S.documentTypeListItem('lead').title('Leads')]),
      }),
    ],

    schema: {
      types: leadSchemaTypes,
    },
  },
])
