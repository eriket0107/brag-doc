export const slugify = (filename: string): string => {
  return filename
    .replace(/\.[^/.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s\-_]/g, '')
    .replace(/[\s\-_]+/g, '-')
    .replace(/^-+|-+$/g, '');
};
