# AI Article Platform SRS Documentation

This directory contains the local Zudoku documentation site for the AI Article Platform Software Requirements Specification.

## SRS structure

1. Introduction
2. General Description
3. Functional Requirements
4. Interface Requirements
5. Non-Functional Requirements
6. Data Requirements
7. Design Constraints
8. Verification and Acceptance Criteria
9. Appendices

## Requirements

- Node.js and npm

## Install dependencies

From this directory, install the dependencies:

```bash
npm install
```

## Start local development

```bash
npm run dev
```

Open the local URL printed by Zudoku in the terminal.

## Create a production build

```bash
npm run build
```

The generated site is written to `dist/ai-article-platform/` for GitHub Pages. To serve that build locally, run:

```bash
npm run preview
```

The original `apis/openapi.yaml` file is retained for future replacement with project API specifications. No API reference is currently configured.
