import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { currentCoverImageUrl } from '../utils/renamedCoverImages';
import { FEATURED_HOME_PROJECTS } from './home';
import { PROJECTS } from './projects';

describe('project photos', () => {
  it('has every project photo on disk', () => {
    const files = [
      ...PROJECTS.flatMap(({ src, detail }) => [src, ...(detail ? [detail.heroImg, ...detail.gallery] : [])]),
      ...FEATURED_HOME_PROJECTS.map(({ src }) => src),
    ];
    for (const file of files) expect(existsSync(`public${file}`), file).toBe(true);
  });

  it('points the mislabelled article covers at the right photos', () => {
    for (const old of ['/assets/img/proj-bath-stone.webp', '/assets/img/proj-paint-swatches.webp']) {
      const current = currentCoverImageUrl(old);
      expect(current).not.toBe(old);
      expect(existsSync(`public${current}`), current).toBe(true);
    }
    expect(currentCoverImageUrl('/api/uploads/abc')).toBe('/api/uploads/abc');
  });
});
