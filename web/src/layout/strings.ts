import type { Lang } from '../lib/language';

/** The words of the header, shared by every page. */
export const strings: Record<Lang, {
  skip: string;
  nav: { work: string; training: string; contact: string; cv: string };
  toLight: string;
  toDark: string;
}> = {
  en: { skip: 'Skip to content', nav: { work: 'Work', training: 'Training', contact: 'Contact', cv: 'CV' }, toLight: 'Switch to light theme', toDark: 'Switch to dark theme' },
  es: { skip: 'Saltar al contenido', nav: { work: 'Proyectos', training: 'Entrenamiento', contact: 'Contacto', cv: 'CV' }, toLight: 'Cambiar a tema claro', toDark: 'Cambiar a tema oscuro' },
  fr: { skip: 'Aller au contenu', nav: { work: 'Projets', training: 'Entraînement', contact: 'Contact', cv: 'CV' }, toLight: 'Passer au thème clair', toDark: 'Passer au thème sombre' },
};
