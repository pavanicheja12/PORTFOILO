# PAVANI ARCHIVE

**A dark editorial portfolio for presenting product, design, and engineering work.**

![React](https://img.shields.io/badge/React-191919?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)

## PROJECT OVERVIEW

Pavani Archive is a personal portfolio interface built around a distinctive editorial museum concept. It presents identity, selected projects, process, tools, and project case studies through deep-linkable chambers.

**Status:** Personal portfolio application  
**Primary direction:** Creative frontend, visual identity, case-study presentation

## DESIGN / PRODUCT THINKING

The interface uses a calm architectural system:

- An entrance hero establishes identity.
- A project archive provides direct case-study entry points.
- Process and development sections explain work method and technical range.
- Reduced-motion support is integrated with the visual experience.
- GitHub-curated project content is treated as a live data source and has fallback states.

## FEATURES

- Section/chamber navigation with active-state tracking.
- Deep-linkable project case studies using repository hashes.
- GitHub-curated exhibit fetching and refresh behavior.
- Reduced-motion support.
- Responsive project archive, process, and technology sections.
- Explicit loading and unavailable-data states.

## TECHNOLOGY

| Area | Technology |
|---|---|
| Frontend | React 19, TypeScript |
| Build | Vite |
| Styling | Tailwind CSS |
| Motion | Framer Motion |
| 3D | Three.js |
| Icons | Lucide React |

## ARCHITECTURE

```mermaid
flowchart LR
  U[Visitor] --> A[React Portfolio]
  A --> N[Chamber Navigation]
  A --> P[Project Archive]
  P --> G[GitHub Repository Service]
  G -->|Public data| P
  A --> C[Deep-linkable Case Studies]
```

## INSTALLATION

Prerequisites: Node.js and npm.

```sh
npm install
npm run dev
```

Validation:

```sh
npm run lint
npm run build
```

## PROJECT STATUS

**Personal portfolio application**

The repository includes a live GitHub-curated archive. Availability and content depend on public repository data and network access.

## LEARNINGS AND FUTURE IMPROVEMENTS

- Build a reusable visual system without making screenshots or claims.
- Keep navigation calm and accessible despite an architectural presentation.
- Strengthen fallback behavior when GitHub data is unavailable.
- Add verified project screenshots and deployment details as they become available.

## CREDITS AND LICENSE

Uses React, Vite, Tailwind CSS, Framer Motion, Three.js, and Lucide. Source headers indicate Apache-2.0 in some files; a repository-level license should be added if the complete project is to be distributed under one license.
