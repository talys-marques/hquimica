import { getCollection } from 'astro:content';

// Newest first; `ordem` breaks ties between posts from the same day
export const noticias = async () =>
  (await getCollection('blog')).sort((a, b) => b.data.data - a.data.data || b.data.ordem - a.data.ordem);
