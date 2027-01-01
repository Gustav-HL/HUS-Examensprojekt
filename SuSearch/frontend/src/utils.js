export function getImageUrl(filename) {
  const cleanName = filename.replace(/^\/?(images\/)?/, '');
  return `${import.meta.env.BASE_URL}images/${cleanName}`;
}