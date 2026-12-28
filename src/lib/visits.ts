interface Hit {
  kind: 'view' | 'click';
  [detail: string]: string | undefined;
}

const skipKey = 'beni-sayma';
const linkHosts: readonly (readonly [host: string, link: string])[] = [
  ['linkedin.com', 'linkedin'],
  ['github.com', 'github'],
  ['medium.com', 'medium'],
  ['play.google.com', 'google-play'],
  ['apps.apple.com', 'app-store'],
  ['ui.highwren.com', 'highwren-ui'],
  ['cosum.app', 'cosum'],
];

function linkOf(anchor: HTMLAnchorElement): string | undefined {
  if (anchor.protocol === 'mailto:') return 'email';
  if (anchor.origin === location.origin) return anchor.pathname.endsWith('.pdf') ? 'cv' : undefined;
  return linkHosts.find(
    ([host]) => anchor.hostname === host || anchor.hostname.endsWith(`.${host}`),
  )?.[1];
}

function sourceHost(): string | undefined {
  if (!document.referrer) return undefined;
  const { host } = new URL(document.referrer);
  return host === location.host ? undefined : host;
}

function readSkipChoice(): boolean {
  const address = new URL(location.href);
  const asked = address.searchParams.has(skipKey);
  if (asked) {
    address.searchParams.delete(skipKey);
    history.replaceState(history.state, '', address);
  }
  try {
    if (asked) localStorage.setItem(skipKey, '1');
    return localStorage.getItem(skipKey) !== null;
  } catch {
    return asked;
  }
}

export function countVisits(address: string): (pathname: string) => void {
  if (readSkipChoice()) return () => {};

  const send = (hit: Hit) => navigator.sendBeacon?.(address, JSON.stringify(hit));
  let counted: string | undefined;

  document.addEventListener(
    'click',
    ({ target }) => {
      const anchor =
        target instanceof Element ? target.closest<HTMLAnchorElement>('a[href]') : null;
      const link = anchor ? linkOf(anchor) : undefined;
      if (link) send({ kind: 'click', link });
    },
    { capture: true },
  );

  return function countView(pathname) {
    if (pathname === counted) return;
    counted = pathname;
    const [, language, project] =
      /^\/(tr|en)(?:\/projects\/([a-z0-9-]+))?(?:\/|$)/.exec(pathname) ?? [];
    if (language) send({ kind: 'view', language, project, from: sourceHost() });
  };
}
