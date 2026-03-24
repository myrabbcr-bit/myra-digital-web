// ────────────────────────────────────────────────────────
// sanity.ts — Client Sanity pour récupérer le contenu
// ────────────────────────────────────────────────────────
// Ce fichier connecte ton site Astro à Sanity (ton CMS)
// Tu mettras les vraies valeurs dans les variables d'env

import { createClient } from '@sanity/client';

// ── Configuration (mettre dans .env) ──────────────────
// SANITY_PROJECT_ID=ton-project-id
// SANITY_DATASET=production
// SANITY_API_VERSION=2024-01-01

export const sanityClient = createClient({
  projectId: import.meta.env.SANITY_PROJECT_ID || 'TON_PROJECT_ID',
  dataset: import.meta.env.SANITY_DATASET || 'production',
  apiVersion: import.meta.env.SANITY_API_VERSION || '2024-01-01',
  useCdn: true, // true = cache rapide, false = données fraîches
});

// ── Helper pour les images Sanity ─────────────────────
// Sanity stocke les images avec un format spécial
// Cette fonction construit l'URL de l'image
export function getSanityImageUrl(image: any, width?: number): string {
  if (!image?.asset?._ref) return '';
  const ref = image.asset._ref;
  const [, id, dimensions, format] = ref.split('-');
  const baseUrl = `https://cdn.sanity.io/images/${import.meta.env.SANITY_PROJECT_ID}/production/${id}-${dimensions}.${format}`;
  return width ? `${baseUrl}?w=${width}&auto=format` : `${baseUrl}?auto=format`;
}

// ── Exemple de requête GROQ ───────────────────────────
// GROQ = langage de requête de Sanity (comme SQL mais pour JSON)
export async function getProjects() {
  return await sanityClient.fetch(`
    *[_type == "project"] | order(publishedAt desc) {
      _id,
      title,
      slug,
      description,
      mainImage,
      tags,
      url,
      publishedAt
    }
  `);
}

export async function getPageContent(page: string) {
  return await sanityClient.fetch(`
    *[_type == "page" && slug.current == $page][0] {
      title,
      description,
      sections
    }
  `, { page });
}
