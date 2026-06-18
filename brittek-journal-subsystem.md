# Journal Subsystem Implementation Guide

## Overview

The Journal layer is Brittek's long-term content memory system. It compiles MDX entries into structured atoms, exposes them at `/journal`, archives legacy entries, and feeds the system memory index (`/site-index.json`, `/llms.txt`).

This system **differentiates Brittek from normal agencies** — every engagement, decision, and insight becomes a queryable artifact.

## Architecture

```
content/
  └── journal/
      ├── 2026-06-15-system-constitution.mdx
      ├── 2026-06-10-bbs-migration.mdx
      ├── 2026-05-30-aeo-diagnostic.mdx
      └── index.ts                           # Journal entry registry

app/
  ├── journal/
  │   ├── page.tsx                          # Journal index (list view)
  │   └── [slug]/
  │       └── page.tsx                      # Individual entry
  └── api/
      └── journal/
          └── search/
              └── route.ts                  # Future: full-text search endpoint

lib/
  └── journal/
      ├── compiler.ts                       # MDX → JournalEntry atom
      ├── index.ts                          # Entry retrieval utilities
      └── archive.ts                        # Archive filtering/sorting
```

## MDX Frontmatter Schema

Every journal entry uses YAML frontmatter matching the `JournalEntry` atom:

```mdx
---
id: journal-2026-06-15-system-constitution
slug: system-constitution
title: System Constitution Layer — Brittek Operating Model
type: journal
tags: [architecture, bos, dual-rendering, system-design]
lifecycle: published
visibility: public
created: 2026-06-15T10:30:00+11:00
modified: 2026-06-15T14:20:00+11:00
excerpt: Implementing the four missing primitives that transform Brittek from a website into a self-regulating operating system — runtime semantics, content atomization, dual rendering, and the system graph compiler.
---

## Context

Brittek currently functions as an **aesthetic system with strong structure, but no formal runtime semantics**...

[Entry content continues in MDX...]
```

## Entry Types

| Type       | Purpose                                | Visibility Default |
| ---------- | -------------------------------------- | ------------------ |
| `journal`  | Long-form narrative entries            | `public`           |
| `note`     | Short observations/bookmarks           | `public`           |
| `insight`  | Extracted learnings                    | `public`           |
| `decision` | Architecture/business decision records | `internal`         |

## MDX Compiler Implementation

**File:** `lib/journal/compiler.ts`

```ts
import { compile } from "@mdx-js/mdx";
import { JournalEntry } from "@/lib/system/constitution";
import matter from "gray-matter";
import { remark } from "remark";
import strip from "strip-markdown";

/**
 * Compile MDX file to JournalEntry atom
 */
export async function compileJournalEntry(
  filePath: string
): Promise<JournalEntry> {
  const fs = await import("fs/promises");
  const path = await import("path");

  const source = await fs.readFile(filePath, "utf-8");
  const { data, content } = matter(source);

  // Generate excerpt if not provided
  let excerpt = data.excerpt;
  if (!excerpt) {
    const plainText = await remark()
      .use(strip)
      .process(content);
    excerpt = String(plainText).slice(0, 200) + "...";
  }

  // Validate required fields
  if (!data.id || !data.slug || !data.title) {
    throw new Error(`Missing required frontmatter in ${filePath}`);
  }

  return {
    id: data.id,
    slug: data.slug,
    title: data.title,
    type: data.type || "journal",
    tags: data.tags || [],
    lifecycle: data.lifecycle || "draft",
    visibility: data.visibility || "public",
    created: data.created,
    modified: data.modified,
    body: content,
    excerpt,
  };
}

/**
 * Compile all journal entries from content/journal/
 */
export async function compileAllEntries(): Promise<JournalEntry[]> {
  const fs = await import("fs/promises");
  const path = await import("path");

  const journalDir = path.join(process.cwd(), "content", "journal");
  const files = await fs.readdir(journalDir);

  const mdxFiles = files.filter((f) => f.endsWith(".mdx"));

  const entries = await Promise.all(
    mdxFiles.map((file) =>
      compileJournalEntry(path.join(journalDir, file))
    )
  );

  // Sort by created date (newest first)
  return entries.sort(
    (a, b) => new Date(b.created).getTime() - new Date(a.created).getTime()
  );
}
```

## Journal Index Page

**File:** `app/journal/page.tsx`

```tsx
import { compileAllEntries } from "@/lib/journal/compiler";
import { isPublicContent } from "@/lib/system/constitution";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMeta({
  title: "Journal",
  description: "Technical notes, insights, and operational documentation from Brittek Digital.",
  path: "/journal",
});

export default async function JournalPage() {
  const allEntries = await compileAllEntries();
  const publicEntries = allEntries.filter((e) =>
    isPublicContent(e.lifecycle, e.visibility)
  );

  return (
    <main>
      <div className="wrap">
        <section className="section">
          <div className="grid-2">
            <div>
              <span className="kicker">Journal</span>
            </div>
            <div>
              <h1 className="h-section">
                Operational Archive
              </h1>
              <p className="body-lg" style={{ marginTop: "1.4em" }}>
                Technical documentation, system decisions, and insights. All
                entries are machine-readable and structured for retrieval.
              </p>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="journal-list">
            {publicEntries.length === 0 && (
              <p className="meta">No published entries yet.</p>
            )}

            {publicEntries.map((entry) => (
              <Link
                key={entry.id}
                href={`/journal/${entry.slug}`}
                className="journal-entry-card"
              >
                <div className="journal-entry-meta">
                  <span className="meta">{entry.type.toUpperCase()}</span>
                  <span className="meta">
                    {new Date(entry.created).toLocaleDateString("en-AU", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                </div>
                <h2 className="journal-entry-title">{entry.title}</h2>
                {entry.excerpt && (
                  <p className="body-sm journal-entry-excerpt">
                    {entry.excerpt}
                  </p>
                )}
                <div className="journal-entry-tags">
                  {entry.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
```

## Individual Entry Page

**File:** `app/journal/[slug]/page.tsx`

```tsx
import { compileAllEntries } from "@/lib/journal/compiler";
import { pageMeta } from "@/lib/seo";
import { MDXRemote } from "next-mdx-remote/rsc";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const entries = await compileAllEntries();
  return entries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const entries = await compileAllEntries();
  const entry = entries.find((e) => e.slug === params.slug);

  if (!entry) return {};

  return pageMeta({
    title: entry.title,
    description: entry.excerpt || entry.title,
    path: `/journal/${entry.slug}`,
  });
}

export default async function JournalEntryPage({
  params,
}: {
  params: { slug: string };
}) {
  const entries = await compileAllEntries();
  const entry = entries.find((e) => e.slug === params.slug);

  if (!entry) notFound();

  return (
    <main>
      <div className="wrap">
        <article className="section">
          <header className="journal-entry-header">
            <div className="journal-entry-meta">
              <span className="meta">{entry.type.toUpperCase()}</span>
              <span className="meta">
                {new Date(entry.created).toLocaleDateString("en-AU", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>
            <h1 className="h-display">{entry.title}</h1>
            {entry.tags.length > 0 && (
              <div className="journal-entry-tags" style={{ marginTop: "2rem" }}>
                {entry.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </header>

          <div className="journal-entry-body prose">
            <MDXRemote source={entry.body} />
          </div>

          {entry.modified && entry.modified !== entry.created && (
            <footer className="journal-entry-footer">
              <p className="meta">
                Last updated:{" "}
                {new Date(entry.modified).toLocaleDateString("en-AU", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </footer>
          )}
        </article>
      </div>
    </main>
  );
}
```

## Archive Filtering

**File:** `lib/journal/archive.ts`

```ts
import { JournalEntry } from "@/lib/system/constitution";

/**
 * Filter entries by tag
 */
export function filterByTag(
  entries: JournalEntry[],
  tag: string
): JournalEntry[] {
  return entries.filter((e) => e.tags.includes(tag));
}

/**
 * Filter entries by type
 */
export function filterByType(
  entries: JournalEntry[],
  type: JournalEntry["type"]
): JournalEntry[] {
  return entries.filter((e) => e.type === type);
}

/**
 * Filter entries by date range
 */
export function filterByDateRange(
  entries: JournalEntry[],
  startDate: Date,
  endDate: Date
): JournalEntry[] {
  return entries.filter((e) => {
    const created = new Date(e.created);
    return created >= startDate && created <= endDate;
  });
}

/**
 * Get all unique tags across entries
 */
export function getAllTags(entries: JournalEntry[]): string[] {
  const tagSet = new Set<string>();
  entries.forEach((e) => e.tags.forEach((t) => tagSet.add(t)));
  return Array.from(tagSet).sort();
}
```

## Styling (add to globals.css)

```css
/* Journal Entry Card */
.journal-entry-card {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 28px 0;
  border-bottom: 1px solid var(--border);
  transition: background 0.12s;
}

.journal-entry-card:hover {
  background: rgba(0, 0, 0, 0.015);
}

.journal-entry-meta {
  display: flex;
  gap: 16px;
  align-items: center;
}

.journal-entry-title {
  font-family: var(--f-display);
  font-size: clamp(18px, 2vw, 24px);
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1.15;
  color: var(--ink);
}

.journal-entry-excerpt {
  color: var(--ink-2);
  max-width: 62ch;
}

.journal-entry-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag {
  font-family: var(--f-mono);
  font-size: 9px;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--ink-3);
  padding: 4px 10px;
  border: 1px solid var(--border);
  border-radius: 2px;
}

/* Journal Entry Body (prose styling) */
.journal-entry-body.prose {
  max-width: 72ch;
  margin-top: 3rem;
}

.prose h2 {
  font-family: var(--f-display);
  font-size: clamp(22px, 2.4vw, 32px);
  font-weight: 500;
  letter-spacing: -0.025em;
  margin-top: 3rem;
  margin-bottom: 1rem;
  color: var(--ink);
}

.prose h3 {
  font-family: var(--f-display);
  font-size: clamp(18px, 2vw, 24px);
  font-weight: 500;
  letter-spacing: -0.02em;
  margin-top: 2.5rem;
  margin-bottom: 0.8rem;
  color: var(--ink);
}

.prose p {
  font-size: 16px;
  line-height: 1.72;
  color: var(--ink-2);
  margin-bottom: 1.4em;
}

.prose code {
  font-family: var(--f-mono);
  font-size: 0.9em;
  background: rgba(0, 0, 0, 0.04);
  padding: 2px 6px;
  border-radius: 2px;
}

.prose pre {
  background: rgba(0, 0, 0, 0.04);
  padding: 1.5rem;
  border-radius: 4px;
  overflow-x: auto;
  margin: 2rem 0;
}

.prose pre code {
  background: none;
  padding: 0;
}

.journal-entry-footer {
  margin-top: 4rem;
  padding-top: 2rem;
  border-top: 1px solid var(--border);
}
```

## Integration with System Index

Update `/site-index.json` to include journal entries:

```ts
// In app/site-index.json/route.ts
import { compileAllEntries } from "@/lib/journal/compiler";

const journalEntries = await compileAllEntries();
const publicJournal = journalEntries.filter((e) =>
  isPublicContent(e.lifecycle, e.visibility)
);

// Add to SystemIndex
index.entities.journal = publicJournal.map((e) => ({
  id: e.id,
  type: "journal" as const,
  title: e.title,
  description: e.excerpt,
  url: `/journal/${e.slug}`,
  metadata: {
    created: e.created,
    tags: e.tags,
  },
}));
```

## Example First Entry

**File:** `content/journal/2026-06-18-system-constitution.mdx`

```mdx
---
id: journal-2026-06-18-constitution
slug: system-constitution
title: System Constitution Layer Implementation
type: journal
tags: [architecture, bos, primitives, dual-rendering]
lifecycle: published
visibility: public
created: 2026-06-18T16:45:00+11:00
excerpt: Implementing the four missing primitives that elevate Brittek from a design studio website into a self-regulating operating system with machine-readable architecture.
---

## Context

Brittek operates as a design and engineering studio, but the website currently functions as an **aesthetic system with strong structure yet no formal runtime semantics**. The content and presentation are merged in JSX blocks, preventing:

- Content reusability across contexts
- Machine-readable structured output
- Journal/archive scalability
- Agent-native discovery

This entry documents the implementation of the **System Constitution Layer** — four missing primitives that unlock dual human/agent rendering.

## The Four Primitives

### 1. System State Model

Runtime interpretation modes replace static layouts:

- **Mode**: `explore | read | inspect | deconstruct | execute`
- **Density**: `low | medium | high`
- **Motion**: `reduced | normal | cinematic`
- **Audience**: `human | agent | hybrid`

Every page becomes a stateful interpretation, not a fixed layout.

### 2. Content Atomization

Content exists independently of presentation. Instead of hardcoded JSX:

\`\`\`ts
// content/principles.ts
export const operatingPrinciples: DesignPrinciple[] = [
  {
    id: "prin-001",
    title: "Machine-readable first; human-legible always.",
    category: "architecture",
    weight: "core",
    lifecycle: "published",
  },
];
\`\`\`

Presentation becomes a renderer consuming structured atoms.

### 3. Dual Layer Rendering

Every page emits:

- **Human View**: Rendered React components with cinematic interactions
- **Agent View**: JSON mirror at `/site-index.json` and `/llm.json`

Example agent view structure:

\`\`\`json
{
  "page": "services",
  "type": "system-node",
  "sections": [
    {
      "id": "capabilities",
      "purpose": "catalog",
      "contentType": "structured-cards"
    }
  ]
}
\`\`\`

### 4. Journal Layer

This entry itself is an artifact of the journal subsystem:

- MDX entries compile to `JournalEntry` atoms
- Frontmatter maps to lifecycle/visibility/tags
- Entries feed `/journal`, `/site-index.json`, and future search

## Implementation Path

**Phase 0**: Token migration (complete — BBS v2026.1 tokens extracted)

**Phase 1**: Content atomization
- Move principles → `content/principles.ts`
- Move capabilities → `content/capabilities.ts`
- Move work artifacts → `content/work.ts`

**Phase 2**: Dual rendering
- `/site-index.json` (system graph)
- `/llm.json` (LLM context payload)
- Update `public/llms.txt`

**Phase 3**: Journal
- MDX compiler (`lib/journal/compiler.ts`)
- `/journal` index + `[slug]` pages
- Archive utilities

## Outcome

Brittek transitions from a website to a **self-regulating operating system**:

- Content as structured atoms (single source of truth)
- Dual human/agent rendering (AEO-native)
- Journal memory layer (operational longevity)
- System graph compiler (machine-readable entity graph)

This is the foundation for future agent layers (MCP/A2A) without requiring a rebuild.

---

**Tags**: #architecture #bos #primitives #dual-rendering
**Lifecycle**: Published · Public
\`\`\`

## Next Steps

1. Create `content/journal/` directory
2. Install dependencies: `pnpm add @mdx-js/mdx gray-matter next-mdx-remote remark strip-markdown`
3. Implement `lib/journal/compiler.ts`
4. Create `/journal` and `/journal/[slug]` pages
5. Write first journal entry
6. Add journal entities to `/site-index.json`
7. Reference journal in `public/llms.txt`
