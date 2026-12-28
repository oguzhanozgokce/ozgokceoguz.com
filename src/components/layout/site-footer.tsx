import { getTranslations } from 'next-intl/server';
import { profile } from '@content/profile';
import { Link } from '@/components/ds/link';
import { counterUrl } from '@/lib/site';

export async function SiteFooter() {
  const t = await getTranslations('footer');
  const year = new Date().getFullYear();

  return (
    <footer className="mt-32 border-t border-outline-subtle">
      <div className="site-width flex flex-col gap-4 py-8 text-sm text-on-surface-variant sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1 font-mono text-xs">
          <p>
            © {year} {profile.name}
          </p>
          {counterUrl ? <p className="text-balance">{t('visits')}</p> : null}
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link href="https://ui.highwren.com" isExternal variant="standalone">
            {t('built')}
          </Link>
          <Link href={profile.links.github} isExternal variant="standalone">
            GitHub
          </Link>
          <Link href="#top" variant="standalone">
            {t('top')}
          </Link>
        </div>
      </div>
    </footer>
  );
}
