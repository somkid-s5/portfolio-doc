import React from "react";
import { DocsThemeConfig } from "nextra-theme-docs";

const config: DocsThemeConfig = {
  logo: (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <img
        src="/Logo.png"
        alt="Smart Knowledge Hub Logo"
        style={{ width: "32px", height: "32px", borderRadius: "6px" }}
      />
      <span
        style={{
          fontSize: "18px",
          fontWeight: 700,
          fontFamily: "'Space Grotesk', sans-serif",
          letterSpacing: "0.05em",
        }}
      >
        SMART KNOWLEDGE HUB
      </span>
    </div>
  ),
  project: {
    link: "https://github.com/Somkid-s5",
  },
  docsRepositoryBase: "https://github.com/Somkid-s5/my-knowledge-hub",
  head: ({ title, meta }: any) => (
    <>
      <title>
        {title ? `${title} – Smart Knowledge Hub` : "Smart Knowledge Hub"}
      </title>
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta
        name="description"
        content={
          (meta && meta.description) ||
          "Smart Knowledge Hub - Technical documentation and blog by SMART"
        }
      />
      <meta
        name="og:title"
        content={
          title ? `${title} – Smart Knowledge Hub` : "Smart Knowledge Hub"
        }
      />
      <link rel="icon" href="/Logo.png" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans+Thai:wght@400;500;600;700&family=Noto+Sans+Thai:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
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
    content: "Edit this page on GitHub →",
  },
  feedback: {
    content: "Question? Give us feedback →",
    useLink: () => "https://github.com/Somkid-s5/my-knowledge-hub/issues/new",
  },
  footer: {
    content: (
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "24px",
          padding: "40px 0",
          borderTop: "1px solid rgba(255, 255, 255, 0.05)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            opacity: 0.8,
          }}
        >
          <div
            style={{
              width: "4px",
              height: "4px",
              borderRadius: "50%",
              background: "#10b981",
              boxShadow: "0 0 8px #10b981",
            }}
          />
          <span
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: "11px",
              color: "#10b981",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            System Status: Operational
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
            textAlign: "center",
          }}
        >
          <span
            style={{
              fontSize: "14px",
              fontWeight: 600,
              fontFamily: "'Space Grotesk', sans-serif",
              letterSpacing: "0.02em",
            }}
          >
            © {new Date().getFullYear()}{" "}
            <span style={{ color: "#10b981" }}>SMART</span> KNOWLEDGE HUB
          </span>
          <span
            style={{
              fontSize: "12px",
              opacity: 0.5,
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            Documentation for the curious mind. Built with passion.
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <a
            href="https://www.smart-th.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: "12px",
              fontWeight: 600,
              color: "inherit",
              textDecoration: "none",
              fontFamily: "'IBM Plex Mono', monospace",
              transition: "all 0.2s ease",
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
            onMouseOver={(e) => (e.currentTarget.style.color = "#10b981")}
            onMouseOut={(e) => (e.currentTarget.style.color = "inherit")}
          >
            PORTFOLIO <span style={{ fontSize: "10px", opacity: 0.6 }}>↗</span>
          </a>
          <div
            style={{
              width: "1px",
              height: "12px",
              background: "rgba(255, 255, 255, 0.1)",
            }}
          />
          <a
            href="https://github.com/Somkid-s5"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: "12px",
              fontWeight: 600,
              color: "inherit",
              textDecoration: "none",
              fontFamily: "'IBM Plex Mono', monospace",
              transition: "all 0.2s ease",
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
            onMouseOver={(e) => (e.currentTarget.style.color = "#10b981")}
            onMouseOut={(e) => (e.currentTarget.style.color = "inherit")}
          >
            GITHUB <span style={{ fontSize: "10px", opacity: 0.6 }}>↗</span>
          </a>
        </div>
      </div>
    ),
  },
  nextThemes: {
    defaultTheme: "dark",
  },
};

export default config;
