import { content, type Lang } from '$lib/content';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => [{}, { lang: 'en' }];

export const load: PageLoad = ({ params }) => {
  const lang: Lang = params.lang ?? 'es';
  return { lang, t: content[lang] };
};
