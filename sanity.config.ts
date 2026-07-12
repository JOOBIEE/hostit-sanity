import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import galleryPhoto from './schemaTypes/galleryPhoto'
import testimonial from './schemaTypes/testimonial'
import service from './schemaTypes/service'
import siteSettings from './schemaTypes/siteSettings'
import booking from './schemaTypes/booking'

export default defineConfig({
  name: 'default',
  title: 'HostIt Services',
  projectId: '8ws5aial',
  dataset: 'production',
  plugins: [structureTool()],
  schema: {
    types: [galleryPhoto, testimonial, service, siteSettings, booking],
  },
})