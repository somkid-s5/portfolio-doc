import React from 'react'
import type { DocsThemeConfig } from 'nextra-theme-docs'
import { useConfig } from 'nextra-theme-docs'

const config: DocsThemeConfig = {
  logo: (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '10px',
        fontWeight: 600,
        letterSpacing: '-0.01em',
        color: '#f1f5f9',
      }}
    >
      <img
        src="/Slogo.png"
        alt="Smart Knowledge Hub"
        width={28}
        height={28}
        style={{
          width: '28px',
          height: '28px',
          borderRadius: '6px',
          objectFit: 'cover',
          display: 'block',
        }}
      />
      <span>Smart Knowledge Hub</span>
    </span>
  ),
  project: {
    link: 'https://github.com/somkid-s5/portfolio-doc',
  },
  docsRepositoryBase: 'https://github.com/somkid-s5/portfolio-doc/tree/main',
  color: {
    hue: 158,
    saturation: 82,
  },
  darkMode: false,
  nextThemes: {
    defaultTheme: 'dark',
    forcedTheme: 'dark',
  },
  head: function useHead() {
    const { title, frontMatter } = useConfig()
    const isHome = !title || title === 'Home' || title === 'Index'
    const pageTitle = isHome
      ? 'Smart Knowledge Hub | Enterprise Runbooks & Architecture Docs'
      : `${title} – Smart Knowledge Hub`
    const description =
      frontMatter.description ||
      'Enterprise infrastructure runbooks (Solaris/SPARC, Oracle 19c, Linux LVM/Chrony, TLS/SSH, PowerShell) and project architecture docs by Somkid Sodsai.'

    return (
      <>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{pageTitle}</title>
        <meta name="description" content={description} />
        <link rel="icon" type="image/png" href="/Slogo.png?v=2" />
        <link rel="shortcut icon" type="image/png" href="/Slogo.png?v=2" />
        <link rel="apple-touch-icon" href="/Slogo.png?v=2" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans+Thai:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </>
    )
  },
  sidebar: {
    defaultMenuCollapseLevel: 1,
    toggleButton: true,
  },
  toc: {
    backToTop: true,
  },
  editLink: {
    content: 'Edit this page on GitHub →',
  },
  feedback: {
    content: 'Report an issue or suggest an edit →',
    useLink: () => 'https://github.com/somkid-s5/portfolio-doc/issues/new',
  },
  footer: {
    content: (
      <div className="skh-footer-inner">
        <span>© {new Date().getFullYear()} Somkid Sodsai · Smart Knowledge Hub</span>
        <div className="skh-footer-links">
          <a href="https://www.smart-th.com" target="_blank" rel="noopener noreferrer">
            www.smart-th.com
          </a>
          <a href="https://github.com/somkid-s5" target="_blank" rel="noopener noreferrer">
            github.com/somkid-s5
          </a>
          <a
            href="https://www.credly.com/users/somkid-sodsai.cc51961a"
            target="_blank"
            rel="noopener noreferrer"
          >
            Credly
          </a>
        </div>
      </div>
    ),
  },
}

export default config
