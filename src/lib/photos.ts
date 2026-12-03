/**
 * Photo registry. Drop real photographs into src/assets/photos/ using the file names
 * below (any of .jpg .jpeg .png .webp .avif) and they appear automatically, optimised
 * by astro:assets. Never use stock photos or AI-generated people.
 *
 * Missing photos: `astro dev` shows a labelled placeholder so the slot is visible;
 * production builds omit the slot and pages fall back to a text-only layout.
 */
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/photos/*.{jpg,jpeg,png,webp,avif}', { eager: true });

const byName = new Map<string, ImageMetadata>(
  Object.entries(files).map(([path, mod]) => [path.split('/').pop()!.replace(/\.[^.]+$/, ''), mod.default]),
);

/** The shot list: file name → what the photo should show (also used as placeholder caption). */
export const shotList = {
  'hero-classroom': 'Classroom in session at the Mukhani centre (shoot wide; cropped portrait on desktop, landscape on phones)',
  'centre-exterior': 'Centre exterior, Chaudhary Complex, Canal Road, Mukhani',
  'mentor-teaching': 'A mentor teaching, whiteboard or screen visible',
  'students-laptops': 'Students working on laptops, faces optional',
  'portrait-parthsathi-joshi': 'Portrait: Parthsathi Joshi',
  'portrait-babita-lohani': 'Portrait: Mrs. Babita Lohani',
  'portrait-rajeev-lohani': 'Portrait: Col. Rajeev Lohani (Retd.)',
  'portrait-aayushi-mathpal': 'Portrait: Aayushi Mathpal',
} as const;

export type PhotoName = keyof typeof shotList;

export const getPhoto = (name: PhotoName) => byName.get(name);

/** True when the slot should render: the photo exists, or we're in dev (placeholder). */
export const showPhoto = (name: PhotoName) => byName.has(name) || import.meta.env.DEV;

/** Portrait file name for a leadership entry, e.g. "Col. Rajeev Lohani (Retd.)" → portrait-rajeev-lohani */
export const portraitName = (person: string) =>
  `portrait-${person
    .replace(/\(.*?\)/g, '')
    .replace(/^(Mr|Mrs|Ms|Dr|Col)\.?\s+/i, '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z]+/g, '-')
    .replace(/^-|-$/g, '')}` as PhotoName;
