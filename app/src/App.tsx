import { useEffect } from 'react';
import { Layout } from './components/layout/Layout';
import { IconSprite } from './components/common/IconSprite';
import { useHashRoute } from './hooks/useHashRoute';
import { routes, notFoundRoute, type RouteDef } from './router/routes';

function useGlobalReveal(key: string) {
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal:not(.in)');
    if (!els.length) return;
    if (typeof IntersectionObserver === 'undefined') {
      els.forEach(el => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const target = e.target as HTMLElement;
          const siblings = target.parentElement
            ? [...target.parentElement.children].filter(c =>
                (c as HTMLElement).classList.contains('reveal')
              )
            : [];
          const idx = siblings.indexOf(target);
          if (idx > 0) target.style.transitionDelay = `${idx * 60}ms`;
          target.classList.add('in');
          io.unobserve(target);
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.08 }
    );
    els.forEach(el => io.observe(el));
    }); // end raf
    return () => { cancelAnimationFrame(raf); };
  }, [key]);
}

function matchRoute(hash: string): { route: RouteDef; category?: string } {
  const h = decodeURIComponent(hash.replace(/^#/, ''));
  if (routes[h]) return { route: routes[h] };
  if (h.startsWith('register-')) {
    const cat = h.slice('register-'.length);
    return { route: routes.register, category: cat };
  }
  return { route: notFoundRoute };
}

export default function App() {
  const hash = useHashRoute();
  const { route, category } = matchRoute(hash);
  const PageComponent = route.component;
  useGlobalReveal(hash);
  // update document title
  if (typeof document !== 'undefined' && route.title) {
    document.title = route.title;
  }
  return (
    <>
      <IconSprite />
      <Layout currentGroup={route.group} currentKey={route.key ?? hash.replace(/^#/, '') ?? 'home'}>
        <PageComponent category={category} />
      </Layout>
    </>
  );
}
