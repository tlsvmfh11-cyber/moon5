import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

export type RoutePath = '/' | '/price' | '/system' | '/solo' | '/group' | '/reviews' | '/location' | '/faq';

const VALID_PATHS: RoutePath[] = ['/', '/price', '/system', '/solo', '/group', '/reviews', '/location', '/faq'];

export function normalizePath(pathname: string): RoutePath {
  let clean = pathname.replace(/\/index\.html$/, '').replace(/\/+$/, '');
  if (!clean) clean = '/';
  if (VALID_PATHS.includes(clean as RoutePath)) {
    return clean as RoutePath;
  }
  return '/';
}

interface RouterContextValue {
  path: RoutePath;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  path: '/',
  navigate: () => {},
});

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [path, setPath] = useState<RoutePath>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );

  useEffect(() => {
    const handlePopState = () => {
      setPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string) => {
    if (typeof window === 'undefined') return;
    const [rawPath, hash] = to.split('#');
    const targetPath = rawPath ? normalizePath(rawPath) : path;
    const nextUrl = hash ? `${targetPath}#${hash}` : targetPath;

    if (targetPath !== path || window.location.pathname !== targetPath) {
      window.history.pushState({}, '', nextUrl);
      setPath(targetPath);
    }

    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [path]);

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRoute() {
  return useContext(RouterContext);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRoute();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      rest.target === '_blank'
    ) {
      return;
    }
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
