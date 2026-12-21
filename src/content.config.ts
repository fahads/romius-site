import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const base = z.object({
  name: z.string().min(1), slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  draft: z.boolean(), archived: z.boolean(), webflowId: z.string(),
  updatedOn: z.string(), publishedOn: z.string()
});
const location = base.extend({
  address: z.string(), phone: z.string(), website: z.string(), mapUrl: z.string(),
  northwest: z.boolean(), order: z.number(), city: z.string(), image: z.string(),
  /* Optional descriptive alt text for the location photo (falls back to the name). */
  imageAlt: z.string().optional()
});
/* Optional /providers page fields: short chip label and map pin position (percent of the map box). */
const clinicMap = {
  chipName: z.string().optional(),
  mapX: z.number().min(0).max(100).optional(), mapY: z.number().min(0).max(100).optional(),
  labelSide: z.enum(['left','right']).optional()
};
export const collections = {
  clinics: defineCollection({loader: glob({pattern:'*.json', base:'./src/content/clinics'}), schema:location.extend({fax:z.string(), ...clinicMap})}),
  surgeryLocations: defineCollection({loader: glob({pattern:'*.json', base:'./src/content/surgeryLocations'}), schema:location.extend({metro:z.boolean(), ...clinicMap,
    /* /surgery-locations page: display name (name stays untouched) and facility type (missing = Hospital). */
    displayName:z.string().optional(), facilityType:z.string().optional()})}),
  providers: defineCollection({loader: glob({pattern:'*.json', base:'./src/content/providers'}), schema:base.extend({
    type:z.string(), location:z.string(), bio:z.string(), image:z.string(), thumbnail:z.string(),
    order:z.number(), education:z.record(z.string(),z.string()), homeImage:z.string().optional(),
    /* /providers page: display name, card photo and clinic slugs where the provider practices. */
    displayName:z.string().optional(), cardPhoto:z.string().optional(), sites:z.array(z.string()).optional(),
    /* Natural pixel width of a low-resolution square photo: caps its display size so it is never upscaled. */
    photoWidth:z.number().int().positive().optional()
  })}),
  conditions: defineCollection({loader: glob({pattern:'*.json', base:'./src/content/conditions'}), schema:base.extend({
    category:z.enum(['Men','Women','']), shortDescription:z.string(), body:z.string()
  })})
};
