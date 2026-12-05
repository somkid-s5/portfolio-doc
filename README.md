<div align="center">

# SMART — Knowledge Hub

**Enterprise runbooks & engineering documentation**

[![Knowledge Hub project cover](assets/readme/cover.png)](https://doc.smart-th.com)

[Live documentation](https://doc.smart-th.com) · [Portfolio](https://www.smart-th.com)

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![Nextra](https://img.shields.io/badge/Nextra-3-222222)
![MDX](https://img.shields.io/badge/MDX-Documentation-f9ac00)

</div>

## Overview

Enterprise infrastructure runbooks and engineering project architecture documentation maintained by **Somkid Sodsai** (System Administrator · Infrastructure & Cloud Engineer).

- **Live Documentation:** [https://doc.smart-th.com](https://doc.smart-th.com)
- **Portfolio Profile:** [https://www.smart-th.com](https://www.smart-th.com)
- **Repository:** [https://github.com/somkid-s5/portfolio-doc](https://github.com/somkid-s5/portfolio-doc)

---

## Features and content

1. **Enterprise Runbooks (`/docs/runbooks`) — 9 Sanitized Procedures**
   - **Solaris & SPARC:** ZFS pool/vdev/LUN expansion, SPARC T8 Oracle ILOM CLI & hardware health check, Solaris 11.4 NTP & SMF inspection
   - **Oracle & Enterprise Linux:** Oracle 19c Listener health check & recovery, Linux LVM/XFS/ext4 online expansion, Oracle Linux Chrony NTP client
   - **Security & Windows:** OpenSSL PFX-to-CRT/Key/Chain conversion, OpenSSH host-key recovery, Windows Server PowerShell read-only ops audit
2. **Projects & Architecture (`/docs/projects`) — 4 Engineering Overviews**
   - **InfraHealth** (`Go`, `Wails v2`, `Svelte`, `SQLite`) — Read-only morning health-check desktop app
   - **SysOps · IT Asset Inventory** (`Next.js`, `NestJS`, `Prisma 7`, `PostgreSQL`) — Internal IT registry with VMware vCenter discovery, RBAC, and audit logging
   - **NYRA** (`Rust`, `Clap`, `Ratatui`, `Tokio`) — Portable offline-first CLI/TUI diagnostic toolkit and TOML workflow runner
   - **Cloud Architecture Labs & Study Hub** — 20 GCP Solution Lab Guides (`Portfolio-Lab`, guide-ready) and 5 Certification Study Tracks (`Personal-Knowledge-Base`)

---

## Product preview

The cover above is the December 2026 portfolio artwork, stored in this repository. Explore the current documentation directly:

| View | Link |
| --- | --- |
| Documentation homepage | [Knowledge Hub](https://doc.smart-th.com) |
| Operational procedures | [Runbooks](https://doc.smart-th.com/docs/runbooks) |
| Project architecture and labs | [Engineering projects](https://doc.smart-th.com/docs/projects) |


<!-- readme-gallery:start -->
## Live website screenshots

Captured from the public website by the repository screenshot workflow.

### Documentation homepage

![Documentation homepage](assets/readme/screenshots/home.png)

### Runbook index

![Runbook index](assets/readme/screenshots/runbooks.png)

### Engineering documentation

![Engineering documentation](assets/readme/screenshots/projects.png)

<!-- readme-gallery:end -->

## Tech stack

- **Framework:** Next.js 14.2 + Nextra 3.3 (`nextra-theme-docs`)
- **Language:** TypeScript + MDX
- **Hosting:** Vercel (`https://doc.smart-th.com`)

## Local development

```bash
git clone https://github.com/somkid-s5/portfolio-doc.git
cd portfolio-doc
npm ci
npm run dev
```

Build for production:

```bash
npm run build
```

## Verification

```bash
npm run lint
npm run build
```

The repository documents sanitized operational procedures and project designs. It does not imply that every cloud lab was deployed or that every procedure has been validated against every production environment.

## Project structure

```text
portfolio-doc/
├── components/
│   └── HomeLanding.tsx          # Custom dark editorial landing page
├── pages/
│   ├── _app.tsx                 # Global app wrapper
│   ├── _meta.ts                 # Top-level navigation
│   ├── index.mdx                # Landing page entry
│   └── docs/
│       ├── _meta.ts             # Docs sidebar order
│       ├── index.mdx            # Documentation overview
│       ├── runbooks/            # 9 enterprise operational runbooks
│       └── projects/            # 4 project & architecture overviews
├── public/
│   ├── Slogo.png                # Brand mark & favicon
│   ├── robots.txt               # Search engine directives
│   └── sitemap.xml              # Full route sitemap
├── styles/
│   └── globals.css              # Dark editorial theme overrides
└── theme.config.tsx             # Nextra theme & dynamic page title config
```
