import { getCollection } from 'astro:content';

export async function getArtigos() {
  const all = await getCollection('artigos', ({ data }) => !data.draft);
  return all.sort((a, b) => (b.data.pubDate?.valueOf() ?? Infinity) - (a.data.pubDate?.valueOf() ?? Infinity));
}

export function formatDate(date?: Date) {
  if (!date) return 'Em breve';
  return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' });
}
