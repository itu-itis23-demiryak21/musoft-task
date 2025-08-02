import { createClient } from '@sanity/client';

export const client = createClient({
  projectId: 'kzpx0t6b',
  dataset: 'production',
  apiVersion: '2023-01-01',
  useCdn: true,
});
