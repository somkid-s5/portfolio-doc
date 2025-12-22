<!-- markdownlint-disable MD033 -->
# SMART KNOWLEDGE HUB ⚡

<div align="center">
  <a href="https://github.com/Somkid-s5/my-knowledge-hub">
    <img src="public/overview.jpg" alt="Project Overview" width="100%" style="border-radius: 20px; box-shadow: 0 0 20px rgba(16, 185, 129, 0.4);">
  </a>

  <h3 align="center">A Nextra-powered Documentation & Blog Platform</h3>

  <p align="center">
    Built for the curious mind. Documenting the journey of a Full Stack Developer.
    <br />
    <br />
    <a href="https://smart-knowledge-hub.vercel.app"><strong>Explore the docs »</strong></a>
    <br />
    <br />
    <a href="https://www.smart-th.com">Portfolio</a>
    ·
    <a href="https://github.com/Somkid-s5/my-knowledge-hub/issues">Report Bug</a>
    ·
    <a href="https://github.com/Somkid-s5/my-knowledge-hub/issues">Request Feature</a>
  </p>
</div>

---

<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
  </ol>
</details>

## 🚀 About The Project

**Smart Knowledge Hub** is a centralized repository for technical documentation, tutorials, and development insights. It is designed to act as a "second brain" — capturing knowledge on everything from DevOps and Cloud Infrastructure to Frontend Development and System Architecture.

The project is built on **Nextra**, utilizing the power of Next.js and MDX to create a high-performance, content-focused website. The design mirrors the aesthetic of my main portfolio ([smart-th.com](https://smart-th.com)), featuring:

* 🌑 **Premium Dark Mode**: Easy on the eyes with a sleek, modern UI.
* ✨ **Glassmorphism & Glow Effects**: A distinct visual style using emerald accents (`#10b981`).
* ⚡ **High Performance**: Static Site Generation (SSG) for lightning-fast load times.
* 📝 **MDX Support**: Rich content authoring with React components embedded directly in Markdown.

### 🛠️ Built With

* [![Next.js](https://img.shields.io/badge/next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
* [![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
* [![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
* [![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
* [![Nextra](https://img.shields.io/badge/Nextra-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextra.site/)

## 🏁 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

* Node.js (LTS version recommended)
* npm or yarn

### Installation

1. Clone the repository

   ```sh
   git clone https://github.com/Somkid-s5/my-knowledge-hub.git
   ```

2. Navigate to the project directory

   ```sh
   cd my-knowledge-hub
   ```

3. Install dependencies

   ```sh
   npm install
   # or
   yarn install
   ```

## 💻 Usage

Run the development server to preview your changes locally:

```sh
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Creating New Content

* **Documentation**: Add `.md` or `.mdx` files to `pages/docs`.
* **Blog Posts**: Add `.md` or `.mdx` files to `pages/blog` with appropriate frontmatter (date, description, tags).

## 📂 Project Structure

```bash
my-knowledge-hub/
├── pages/
│   ├── blog/          # Blog posts
│   ├── docs/          # Technical documentation
│   ├── _app.mdx       # Global styles and layout wrappers
│   └── _meta.json     # Site structure configuration
├── public/            # Static assets (images, logos)
├── theme.config.tsx   # Nextra theme configuration
└── package.json       # Project dependencies
```

## 📞 Contact

Somkid - [GitHub](https://github.com/Somkid-s5) - [Website](https://www.smart-th.com)

Project Link: [https://github.com/Somkid-s5/my-knowledge-hub](https://github.com/Somkid-s5/my-knowledge-hub)
