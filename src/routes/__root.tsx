import { createRootRoute, HeadContent, Link, Outlet, Scripts } from '@tanstack/react-router'
import { domAnimation, LazyMotion, MotionConfig } from 'framer-motion'
import type { ReactNode } from 'react'
import { ThemeProvider } from '@/lib/theme'
import appCss from '@/styles/globals.css?url'

const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem('theme');
    var theme = stored === 'light' || stored === 'dark' ? stored : 'dark';
    document.documentElement.classList.add(theme);
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`

const gtagScript = `
window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-CJ1SVDW5GM');
`

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Omkar Ajnadkar | blackbird71SR' },
      { name: 'description', content: 'Personal Website of Omkar Ajnadkar' },
      { name: 'theme-color', content: '#242424' },
      { property: 'og:title', content: 'Omkar Ajnadkar | blackbird71SR' },
      { property: 'og:description', content: 'Personal Website of Omkar Ajnadkar' },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: 'https://blackbird71sr.github.io/' },
      { name: 'twitter:card', content: 'summary' },
      { name: 'twitter:title', content: 'Omkar Ajnadkar | blackbird71SR' },
      { name: 'twitter:description', content: 'Personal Website of Omkar Ajnadkar' },
      {
        name: 'google-site-verification',
        content: 'vX0CNc8WxOGdGmG-WwRywp-zMPwaLF3sPdhue58ONOQ',
      },
    ],
    links: [
      { rel: 'preconnect', href: 'https://cdn.sanity.io' },
      { rel: 'icon', href: '/favicon.ico' },
      { rel: 'canonical', href: 'https://blackbird71sr.github.io/' },
      { rel: 'stylesheet', href: appCss },
    ],
    scripts: [
      { children: themeInitScript },
      {
        src: 'https://www.googletagmanager.com/gtag/js?id=G-CJ1SVDW5GM',
        async: true,
      },
      { children: gtagScript },
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: RootError,
})

function RootComponent() {
  return (
    <RootDocument>
      <ThemeProvider>
        <LazyMotion features={domAnimation}>
          <MotionConfig reducedMotion="user">
            <Outlet />
          </MotionConfig>
        </LazyMotion>
      </ThemeProvider>
    </RootDocument>
  )
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}

function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#FBF9F1] px-6 text-center text-black dark:bg-[rgb(36,36,36)] dark:text-white">
      <p className="text-sm uppercase tracking-[10px] text-gray-500">404</p>
      <h1 className="mt-4 text-3xl font-semibold">Page not found</h1>
      <Link to="/" className="projectButton mt-8">
        Back to Home
      </Link>
    </main>
  )
}

function RootError({ error }: { error: unknown }) {
  const message = error instanceof Error ? error.message : 'An unexpected error occurred.'

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#FBF9F1] px-6 text-center text-black dark:bg-[rgb(36,36,36)] dark:text-white">
      <p className="text-sm uppercase tracking-[10px] text-gray-500">Error</p>
      <h1 className="mt-4 text-3xl font-semibold">Something went wrong</h1>
      <p className="mt-2 max-w-md text-sm text-gray-500">{message}</p>
      <Link to="/" className="projectButton mt-8">
        Reload Home
      </Link>
    </main>
  )
}
