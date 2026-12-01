import React from 'react'
import type { DocsThemeConfig } from 'nextra-theme-docs'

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
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '26px',
          height: '26px',
          borderRadius: '6px',
          border: '1px solid rgba(16, 185, 129, 0.45)',
          backgroundColor: 'rgba(16, 185, 129, 0.12)',
          color: '#34d399',
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: '12px',
          fontWeight: 600,
        }}
      >
        S_
      </span>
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
  head: (
    <>
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Smart Knowledge Hub | Enterprise Runbooks &amp; Infrastructure Docs</title>
      <meta
        name="description"
        content="Enterprise infrastructure runbooks, Solaris/SPARC operations, Oracle 19c administration, Linux LVM/Chrony, TLS/SSH hardening, and cloud notes by Somkid Sodsai."
      />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans+Thai:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
    </>
  ),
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
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          width: '100%',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          fontSize: '12px',
          color: '#94a3b8',
        }}
      >
        <span>© {new Date().getFullYear()} Somkid Sodsai · Smart Knowledge Hub</span>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '16px',
            fontFamily: "'IBM Plex Mono', monospace",
          }}
        >
          <a href="https://smart-th.com" target="_blank" rel="noopener noreferrer">
            smart-th.com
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
