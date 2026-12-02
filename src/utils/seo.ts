export interface NotFoundPolicy {
  status: 200 | 404;
  cacheControl: string;
  noindex: boolean;
}

export function resolveNotFoundPolicy(found: boolean, foundCacheControl: string): NotFoundPolicy {
  if (!found) {
    return {
      status: 404,
      cacheControl: 'public, s-maxage=60',
      noindex: true,
    };
  }
  return {
    status: 200,
    cacheControl: foundCacheControl,
    noindex: false,
  };
}
