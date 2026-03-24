// ────────────────────────────────────────────────────────
// project.ts — Schéma Sanity pour les projets clients
// C'est comme une structure de base de données dans Sanity
// ────────────────────────────────────────────────────────

export default {
  name: 'project',
  title: 'Projet client',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Nom du projet',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'client',
      title: 'Client',
      type: 'string',
    },
    {
      name: 'description',
      title: 'Description courte',
      type: 'text',
      rows: 3,
    },
    {
      name: 'mainImage',
      title: 'Image principale',
      type: 'image',
      options: { hotspot: true },
    },
    {
      name: 'tags',
      title: 'Tags / Services',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: 'Site vitrine', value: 'vitrine' },
          { title: 'E-commerce', value: 'ecommerce' },
          { title: 'CMS', value: 'cms' },
          { title: 'Design', value: 'design' },
          { title: 'SEO', value: 'seo' },
          { title: 'Animation', value: 'animation' },
        ],
      },
    },
    {
      name: 'url',
      title: 'URL du site en ligne',
      type: 'url',
    },
    {
      name: 'publishedAt',
      title: 'Date de livraison',
      type: 'datetime',
    },
  ],
  preview: {
    select: { title: 'title', subtitle: 'client', media: 'mainImage' },
  },
};
