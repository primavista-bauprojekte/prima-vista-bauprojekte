/**
 * Two early articles were saved with cover files whose names did not match what
 * they show (a restaurant on the bathroom article). Their stored URLs resolve to
 * the right photo here; saving the article in the editor stores the new URL.
 */
const RENAMED_COVER_IMAGES: Readonly<Record<string, string>> = {
  '/assets/img/proj-bath-stone.webp': '/assets/img/projects/naturstein-bad-01.webp',
  '/assets/img/proj-paint-swatches.webp': '/assets/img/blog/materialwahl-cover.webp',
};

export function currentCoverImageUrl(url: string): string {
  return RENAMED_COVER_IMAGES[url] ?? url;
}
