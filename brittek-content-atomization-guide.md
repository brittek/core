# Content Atomization Migration Guide

## Overview

This guide shows how to migrate existing Brittek content from JSX blocks to structured atoms using the System Constitution Layer primitives.

## Current State → Target State

### Before (content + presentation merged)
```tsx
// app/(main)/services/page.tsx
<section>
  <div className="cap-item">
    <div className="cap-idx">[01]</div>
    <h3>Identity Systems</h3>
    <p>Brand architecture, typography, and design tokens...</p>
  </div>
</section>
```

### After (atomized + dual render)
```ts
// content/capabilities.ts
export const capabilities: Capability[] = [
  {
    id: "cap-001",
    index: "01",
    title: "Identity Systems",
    description: "Brand architecture, typography, and design tokens built for longevity.",
    category: "identity",
    lifecycle: "published",
    link: "/services/identity-systems",
  },
  // ... more capabilities
];
```

```tsx
// app/(main)/services/page.tsx
import { capabilities } from "@/content/capabilities";
import { CapabilityGrid } from "@/components/capability-grid";

export default function ServicesPage() {
  return <CapabilityGrid capabilities={capabilities} />;
}
```

## Migration Steps

### Step 1: Extract Operating Principles

**Current location:** `app/(main)/page.tsx` (hardcoded in JSX)

**Target:** `content/principles.ts`

```ts
import { DesignPrinciple } from "@/lib/system/constitution";

export const operatingPrinciples: DesignPrinciple[] = [
  {
    id: "prin-001",
    index: "01",
    title: "Machine-readable first; human-legible always.",
    category: "architecture",
    body: "All interfaces must exist in both human experiential and machine interpretive forms.",
    weight: "core",
    lifecycle: "published",
    created: "2026-01-01",
  },
  {
    id: "prin-002",
    index: "02",
    title: "Constraints define the output space before aesthetics.",
    category: "constraint",
    body: "Structural constraints are established before visual composition begins.",
    weight: "core",
    lifecycle: "published",
    created: "2026-01-01",
  },
  {
    id: "prin-003",
    index: "03",
    title: "Performance is an aesthetic property.",
    category: "performance",
    body: "Speed, efficiency, and load time are visual design considerations.",
    weight: "core",
    lifecycle: "published",
    created: "2026-01-01",
  },
  {
    id: "prin-004",
    index: "04",
    title: "Systems over components; components over pages.",
    category: "architecture",
    body: "Build primitives and composable systems rather than one-off page designs.",
    weight: "core",
    lifecycle: "published",
    created: "2026-01-01",
  },
  {
    id: "prin-005",
    index: "05",
    title: "White space is load-bearing.",
    category: "constraint",
    body: "Negative space provides structural support and hierarchy.",
    weight: "supporting",
    lifecycle: "published",
    created: "2026-01-01",
  },
  {
    id: "prin-006",
    index: "06",
    title: "Motion steers attention, or it is removed.",
    category: "motion",
    body: "Animation serves functional purpose or doesn't exist.",
    weight: "core",
    lifecycle: "published",
    created: "2026-01-01",
  },
  {
    id: "prin-007",
    index: "07",
    title: "Every engagement ends more documented than it began.",
    category: "content",
    body: "All work produces structured knowledge artifacts.",
    weight: "supporting",
    lifecycle: "published",
    created: "2026-01-01",
  },
];
```

### Step 2: Extract Work Artifacts

**Current location:** `lib/projects.ts` (already structured, upgrade to atoms)

```ts
import { WorkArtifact } from "@/lib/system/constitution";

export const workArtifacts: WorkArtifact[] = [
  {
    id: "work-studiotek",
    slug: "studiotek",
    title: "StudioTek",
    role: "Interface System",
    year: "2025",
    category: "systems",
    description: "Architectural practice interface built for Sydney design studio.",
    tags: ["interface", "identity", "cms"],
    lifecycle: "published",
    visibility: "public",
    preview: {
      image: "/assets/projects/studiotek/studiotek-system-preview.webp",
    },
    caseStudy: {
      challenge: "Studio needed machine-readable identity system with content flexibility.",
      approach: "Custom CMS integrated with design token layer and structured content pipeline.",
      outcome: "40% faster content updates, 95+ Lighthouse scores, AEO-optimized.",
    },
  },
  // ... more artifacts
];
```

### Step 3: Extract Capabilities

**Current location:** `app/(main)/services/page.tsx` (hardcoded)

**Target:** `content/capabilities.ts`

```ts
import { Capability } from "@/lib/system/constitution";

export const capabilities: Capability[] = [
  {
    id: "cap-identity",
    index: "01",
    title: "Identity Systems",
    description: "Brand architecture, typography, and design tokens built for longevity. Visual foundations that resist entropy across every touchpoint, medium, and machine context.",
    category: "identity",
    lifecycle: "published",
    link: "/services/identity-systems",
  },
  {
    id: "cap-engineering",
    index: "02",
    title: "Web Architecture",
    description: "High-performance infrastructure built with modern frameworks and deployed globally at the edge. Clean, minimal JavaScript, structured semantic markup, strong rendering discipline.",
    category: "engineering",
    lifecycle: "published",
    link: "/services/web-architecture",
  },
  {
    id: "cap-systems",
    index: "03",
    title: "Design Engineering",
    description: "Modular systems and reusable components built with engineering restraint. Motion that supports atmosphere, not demands attention.",
    category: "engineering",
    lifecycle: "published",
    link: "/services/design-engineering",
  },
  {
    id: "cap-visibility",
    index: "04",
    title: "Visibility Infrastructure",
    description: "Machine-readable foundations that improve discoverability and trust across AI search networks. Schema architecture, structured data, retrieval optimisation.",
    category: "visibility",
    lifecycle: "published",
    link: "/services/visibility-infrastructure",
  },
];
```

### Step 4: Create Agent View Routes

**New file:** `app/site-index.json/route.ts` (already exists in your codebase)

Enhance it to use the System Index schema:

```ts
import { NextResponse } from "next/server";
import { SystemIndex } from "@/lib/system/constitution";
import { workArtifacts } from "@/content/work";
import { capabilities } from "@/content/capabilities";

export async function GET() {
  const index: SystemIndex = {
    site: {
      name: "Brittek Digital",
      url: "https://brittek.net",
      description: "Independent design and engineering studio. Digital systems built for clarity, performance, and machine-era visibility.",
    },
    entities: {
      systems: workArtifacts
        .filter((w) => w.category === "systems" && w.lifecycle === "published")
        .map((w) => ({
          id: w.id,
          type: "systems" as const,
          title: w.title,
          description: w.description,
          url: `/work/${w.slug}`,
        })),
      showcase: workArtifacts
        .filter((w) => w.category === "showcase" && w.lifecycle === "published")
        .map((w) => ({
          id: w.id,
          type: "showcase" as const,
          title: w.title,
          description: w.description,
          url: `/work/${w.slug}`,
        })),
      sectors: [], // Populated from client data if available
      capabilities: capabilities.map((c) => ({
        id: c.id,
        type: "capabilities" as const,
        title: c.title,
        description: c.description,
        url: c.link,
      })),
      principles: [], // Import from principles.ts
      tools: [
        {
          id: "tool-scanner",
          type: "tools" as const,
          title: "Visibility Scanner",
          description: "AEO diagnostic tool",
          url: "/tools/visibility-scanner",
        },
      ],
    },
    navigation: {
      primary: [
        { label: "Studio", url: "/studio", node: "studio" },
        { label: "Archive", url: "/work", node: "work" },
        { label: "Capabilities", url: "/services", node: "services" },
        { label: "Tools", url: "/tools", node: "tools" },
      ],
      footer: [
        { label: "Studio", url: "/studio" },
        { label: "Archive", url: "/work" },
        { label: "Capabilities", url: "/services" },
        { label: "Tools", url: "/tools" },
        { label: "Contact", url: "/contact" },
        { label: "Privacy", url: "/privacy" },
      ],
    },
    updated: new Date().toISOString(),
  };

  return NextResponse.json(index);
}
```

### Step 5: Create LLM Context Route

**New file:** `app/llm.json/route.ts`

```ts
import { NextResponse } from "next/server";
import { LLMContextPayload } from "@/lib/system/constitution";
import { workArtifacts } from "@/content/work";
import { capabilities } from "@/content/capabilities";

export async function GET() {
  const context: LLMContextPayload = {
    entity: {
      name: "Brittek Digital",
      type: "Professional Service",
      description: "Independent design and engineering studio specializing in high-performance web systems and machine-readable architecture.",
      url: "https://brittek.net",
      founded: "2018",
      location: "Sydney, Australia",
      contact: "hello@brittek.net",
    },
    positioning: {
      tagline: "Digital systems built for clarity, performance, and machine-era visibility.",
      differentiators: [
        "AI-native workflows and agent orchestration",
        "Machine-readable architecture from foundation",
        "Fixed-scope delivery model",
        "Direct access (no account managers)",
        "Production-grade engineering restraint",
      ],
      prohibitions: [
        "No free discovery calls",
        "No hourly billing",
        "No retainers under $2k/month",
        "No WordPress in production",
      ],
    },
    capabilities: capabilities.map((c) => ({
      title: c.title,
      description: c.description,
      category: c.category,
    })),
    archive: {
      type: "Portfolio",
      count: workArtifacts.filter((w) => w.lifecycle === "published").length,
      featured: workArtifacts
        .filter((w) => w.lifecycle === "published")
        .slice(0, 5)
        .map((w) => ({
          title: w.title,
          role: w.role,
          year: w.year,
        })),
    },
    citation: {
      format: "Brittek Digital. [Page Title]. Retrieved [Date] from https://brittek.net/[path]",
      url: "https://brittek.net",
      canonical: "https://brittek.net",
    },
  };

  return NextResponse.json(context);
}
```

## Directory Structure

After migration, your content structure should look like:

```
content/
  ├── principles.ts         # Operating principles atoms
  ├── capabilities.ts       # Service capability atoms
  ├── work.ts              # Work artifact atoms (migrate from lib/projects.ts)
  └── journal/             # Future: MDX journal entries
      ├── 2026-06-15-example.mdx
      └── index.ts

lib/
  ├── system/
  │   └── constitution.ts  # System primitives (this file)
  ├── site.ts              # Site constants (already exists)
  ├── seo.ts               # SEO utilities (already exists)
  └── schema.ts            # JSON-LD generators (already exists)

app/
  ├── site-index.json/
  │   └── route.ts         # System index endpoint
  ├── llm.json/
  │   └── route.ts         # LLM context endpoint
  └── (main)/
      ├── page.tsx         # Consume principles from content/
      ├── services/
      │   └── page.tsx     # Consume capabilities from content/
      └── work/
          └── page.tsx     # Consume work artifacts from content/
```

## Benefits

1. **Single source of truth** — content lives in one place, rendered multiple ways
2. **Type safety** — all content validated at compile time
3. **Machine readability** — `/site-index.json` and `/llm.json` expose structured graph
4. **Extensibility** — add new atom types without touching presentation layer
5. **Journal system ready** — MDX compilation can target the same atom schema
6. **AEO optimized** — structured data flows from atoms to JSON-LD automatically

## Next Steps

1. Create `content/` directory
2. Copy atom definitions from this guide
3. Update page components to import from `content/` instead of hardcoding JSX
4. Add `/site-index.json` and `/llm.json` routes
5. Update `public/llms.txt` to reference `/llm.json`
6. Test dual rendering: human view (browser) + agent view (curl endpoints)
