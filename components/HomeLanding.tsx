import React, { useState } from 'react'
import Link from 'next/link'

type ConsoleKey = 'solaris' | 'ilom' | 'oracle' | 'linux'
type TrackKey = 'all' | 'solaris-sparc' | 'oracle-linux' | 'security-win'

interface ConsolePreset {
  key: ConsoleKey
  label: string
  prompt: string
  summary: string
  href: string
  commands: string[]
}

const CONSOLE_PRESETS: ConsolePreset[] = [
  {
    key: 'solaris',
    label: 'Solaris ZFS',
    prompt: 'root@solaris11:~# zfs-precheck',
    summary: 'Inspect ZFS pool state, disk mapping, and multipath visibility before vdev expansion.',
    href: '/docs/runbooks/solaris-zfs-storage',
    commands: [
      'zpool status -v',
      'zpool list -o name,size,alloc,free,health',
      'iostat -En',
      'cfgadm -al',
    ],
  },
  {
    key: 'ilom',
    label: 'SPARC ILOM',
    prompt: '-> /System ilom-health-check',
    summary: 'Verify SPARC T8 hardware fault telemetry, sensors, and firmware readiness read-only.',
    href: '/docs/runbooks/sparc-t8-ilom-health',
    commands: [
      'version',
      'show /System',
      'show /HOST',
      'show faulty',
    ],
  },
  {
    key: 'oracle',
    label: 'Oracle 19c',
    prompt: 'oracle@dbhost:~$ tns-health-check',
    summary: 'Validate Oracle Database Listener registration, endpoints, and TNS reachability.',
    href: '/docs/runbooks/oracle-listener-health',
    commands: [
      'lsnrctl status',
      'lsnrctl services',
      'tnsping ORCL',
      'ss -tlnp | grep 1521',
    ],
  },
  {
    key: 'linux',
    label: 'Linux LVM',
    prompt: 'admin@rhel9:~$ storage-audit',
    summary: 'Check block devices, mountpoints, physical volumes, and logical extents before resize.',
    href: '/docs/runbooks/linux-lvm-expansion',
    commands: [
      'lsblk -f',
      'df -hT',
      'sudo pvs && sudo vgs',
      'sudo lvs -o lv_name,vg_name,lv_size,lv_attr',
    ],
  },
]

interface RunbookItem {
  slug: string
  tag: string
  track: Exclude<TrackKey, 'all'>
  title: string
  description: string
  command: string
}

const RUNBOOKS: RunbookItem[] = [
  {
    slug: '/docs/runbooks/solaris-zfs-storage',
    tag: 'Solaris 11.4',
    track: 'solaris-sparc',
    title: 'ZFS Pool, Add Disk & Expand LUN',
    description: 'Disk mapping pre-checks, mirrored vdev provisioning, and live zpool LUN expansion.',
    command: 'zpool online -e',
  },
  {
    slug: '/docs/runbooks/sparc-t8-ilom-health',
    tag: 'SPARC T8',
    track: 'solaris-sparc',
    title: 'Oracle ILOM CLI & Hardware Health Check',
    description: 'Inspect PSU/fan/temp sensors, FRU fault records, and out-of-band SP connectivity.',
    command: 'fmadm faulty',
  },
  {
    slug: '/docs/runbooks/solaris-ntp-smf',
    tag: 'Solaris 11.4',
    track: 'solaris-sparc',
    title: 'NTP Client & SMF Inspection',
    description: 'Configure /etc/inet/ntp.conf, enable the NTP SMF service, and verify peer sync.',
    command: 'svcs -xv',
  },
  {
    slug: '/docs/runbooks/oracle-listener-health',
    tag: 'Oracle 19c',
    track: 'oracle-linux',
    title: 'Listener Health Check & Recovery',
    description: 'Validate ORACLE_HOME listener status, dynamic service registration, and tnsping.',
    command: 'lsnrctl services',
  },
  {
    slug: '/docs/runbooks/linux-lvm-expansion',
    tag: 'Linux Storage',
    track: 'oracle-linux',
    title: 'LVM / XFS / ext4 Online Expansion',
    description: 'Extend volume groups and grow XFS or ext4 filesystems safely without downtime.',
    command: 'lvextend -r',
  },
  {
    slug: '/docs/runbooks/oracle-linux-chrony-ntp',
    tag: 'Oracle Linux',
    track: 'oracle-linux',
    title: 'NTP Client with Chrony',
    description: 'Configure /etc/chrony.conf upstream pools and verify clock drift tracking.',
    command: 'chronyc sources',
  },
  {
    slug: '/docs/runbooks/tls-pfx-conversion',
    tag: 'OpenSSL',
    track: 'security-win',
    title: 'Convert PFX to CRT, Key & Chain',
    description: 'Extract leaf certificates, CA chains, and chmod 600 keys with modulus verification.',
    command: 'openssl pkcs12',
  },
  {
    slug: '/docs/runbooks/ssh-host-key-recovery',
    tag: 'OpenSSH',
    track: 'security-win',
    title: 'Safe Host Key Change Recovery',
    description: 'Verify out-of-band SHA256 fingerprints before surgically pruning known_hosts.',
    command: 'ssh-keygen -R',
  },
  {
    slug: '/docs/runbooks/windows-powershell-ops',
    tag: 'Windows Server',
    track: 'security-win',
    title: 'Windows Services & Ops Audit',
    description: 'Read-only PowerShell service readiness, hotfix history, and system event log checks.',
    command: 'Get-HotFix',
  },
]

const FOUNDATION_LINKS = [
  { href: '/docs/linux-server-setup', title: 'Linux Server Setup', detail: 'Hardening, UFW & SSH access' },
  { href: '/docs/docker-basics', title: 'Docker Basics', detail: 'Containers & Compose workflows' },
  { href: '/docs/kubernetes-intro', title: 'Kubernetes Introduction', detail: 'Pods, Deployments & Services' },
  { href: '/docs/github-actions', title: 'GitHub Actions CI/CD', detail: 'Automated build & test pipelines' },
  { href: '/docs/terraform-intro', title: 'Terraform IaC', detail: 'Declarative cloud provisioning' },
]

const BLOG_LINKS = [
  { href: '/blog/hello-world', title: 'Getting Started with Next.js 14', detail: 'App Router & server rendering notes' },
  { href: '/blog/ssh-key-management', title: 'SSH Key Management Best Practices', detail: 'Ed25519 keys & authorized_keys hygiene' },
  { href: '/blog/cicd-pipeline', title: 'Building a CI/CD Pipeline', detail: 'Release automation from commit to production' },
  { href: '/blog/docker-optimization', title: 'Docker Performance Optimization', detail: 'Multi-stage builds & layer caching' },
]

const TRACK_FILTERS: { key: TrackKey; label: string }[] = [
  { key: 'all', label: 'All (9)' },
  { key: 'solaris-sparc', label: 'Solaris & SPARC (3)' },
  { key: 'oracle-linux', label: 'Oracle & Linux (3)' },
  { key: 'security-win', label: 'Security & Windows (3)' },
]

export default function HomeLanding() {
  const [activeConsole, setActiveConsole] = useState<ConsoleKey>('solaris')
  const [activeTrack, setActiveTrack] = useState<TrackKey>('all')

  const preset = CONSOLE_PRESETS.find((item) => item.key === activeConsole) ?? CONSOLE_PRESETS[0]
  const visibleRunbooks =
    activeTrack === 'all' ? RUNBOOKS : RUNBOOKS.filter((item) => item.track === activeTrack)

  return (
    <div className="skh-page">
      <div className="skh-container">
        <section className="skh-hero" aria-label="Overview">
          <div className="skh-hero-copy">
            <h1 className="skh-title">Enterprise Runbooks &amp; Infrastructure Notes</h1>
            <p className="skh-lead">
              Field-tested operating procedures for Oracle Solaris 11.4, SPARC hardware, Oracle
              Database 19c, Enterprise Linux storage, and security hardening — maintained by{' '}
              <a href="https://smart-th.com" target="_blank" rel="noopener noreferrer">
                Somkid Sodsai
              </a>
              .
            </p>
            <div className="skh-actions">
              <Link href="/docs/runbooks" className="skh-btn skh-btn-primary">
                Browse runbooks
              </Link>
              <Link href="/docs" className="skh-btn skh-btn-secondary">
                Explore documentation
              </Link>
            </div>
            <dl className="skh-meta-strip">
              <div className="skh-meta-item">
                <dt className="skh-meta-value">9</dt>
                <dd className="skh-meta-label">Sanitized runbooks</dd>
              </div>
              <div className="skh-meta-item">
                <dt className="skh-meta-value">5</dt>
                <dd className="skh-meta-label">Infrastructure guides</dd>
              </div>
              <div className="skh-meta-item">
                <dt className="skh-meta-value">4</dt>
                <dd className="skh-meta-label">Engineering articles</dd>
              </div>
            </dl>
          </div>

          <div className="skh-console" aria-label="Interactive pre-check command preview">
            <div className="skh-console-header" role="tablist" aria-label="Runbook platform preview">
              {CONSOLE_PRESETS.map((item) => {
                const selected = item.key === activeConsole
                return (
                  <button
                    key={item.key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={`skh-console-tab${selected ? ' is-active' : ''}`}
                    onClick={() => setActiveConsole(item.key)}
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>

            <div className="skh-console-body" role="tabpanel">
              <div className="skh-console-prompt">{preset.prompt}</div>
              <pre className="skh-console-pre">
                <code>
                  {preset.commands.map((cmd, index) => (
                    <span key={cmd} className="skh-console-line">
                      <span className="skh-console-sigil">$</span> {cmd}
                      {index < preset.commands.length - 1 ? '\n' : ''}
                    </span>
                  ))}
                </code>
              </pre>
              <div className="skh-console-footer">
                <p className="skh-console-note">{preset.summary}</p>
                <Link href={preset.href} className="skh-console-link">
                  Open runbook
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="skh-section" aria-labelledby="runbooks-heading">
          <div className="skh-section-head">
            <div>
              <h2 id="runbooks-heading" className="skh-section-title">
                Enterprise Runbooks
              </h2>
              <p className="skh-section-subtitle">
                Reference-checked operational checklists with read-only pre-checks and safe rollback steps.
              </p>
            </div>
            <div className="skh-filter-group" role="group" aria-label="Filter runbooks by track">
              {TRACK_FILTERS.map((filter) => {
                const active = filter.key === activeTrack
                return (
                  <button
                    key={filter.key}
                    type="button"
                    aria-pressed={active}
                    className={`skh-filter-btn${active ? ' is-active' : ''}`}
                    onClick={() => setActiveTrack(filter.key)}
                  >
                    {filter.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="skh-runbook-grid">
            {visibleRunbooks.map((item) => (
              <Link key={item.slug} href={item.slug} className="skh-runbook-item">
                <div className="skh-runbook-top">
                  <span className="skh-runbook-tag">{item.tag}</span>
                  <code className="skh-runbook-cmd">{item.command}</code>
                </div>
                <h3 className="skh-runbook-title">{item.title}</h3>
                <p className="skh-runbook-desc">{item.description}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="skh-section skh-lower-grid" aria-label="Foundations and Engineering Blog">
          <div className="skh-index-panel">
            <div className="skh-index-head">
              <h2 className="skh-index-title">Infrastructure Foundations</h2>
              <Link href="/docs" className="skh-index-all">
                All docs
              </Link>
            </div>
            <ul className="skh-index-list">
              {FOUNDATION_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="skh-index-row">
                    <span className="skh-index-name">{item.title}</span>
                    <span className="skh-index-detail">{item.detail}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="skh-index-panel">
            <div className="skh-index-head">
              <h2 className="skh-index-title">Engineering Blog</h2>
              <Link href="/blog" className="skh-index-all">
                All posts
              </Link>
            </div>
            <ul className="skh-index-list">
              {BLOG_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="skh-index-row">
                    <span className="skh-index-name">{item.title}</span>
                    <span className="skh-index-detail">{item.detail}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  )
}
