const meta = {
  index: {
    title: 'Home',
    type: 'page',
    display: 'hidden',
    theme: {
      layout: 'raw',
      sidebar: false,
      toc: false,
      breadcrumb: false,
      pagination: false,
      timestamp: false,
    },
  },
  blog: {
    title: 'Blog',
    type: 'page',
  },
  docs: {
    title: 'Docs',
    type: 'page',
  },
  portfolio: {
    title: 'Back to Portfolio ↗',
    type: 'page',
    href: 'https://smart-th.com',
    newWindow: true,
  },
}

export default meta
