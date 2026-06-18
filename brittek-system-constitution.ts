/**
 * BRITTEK SYSTEM CONSTITUTION LAYER
 *
 * Runtime state model, content atom schemas, and dual rendering primitives.
 * Place this file in: lib/system/constitution.ts
 */

// ============================================================================
// PRIMITIVE 1: SYSTEM STATE MODEL
// ============================================================================

/**
 * System nodes — canonical page types in Brittek architecture
 */
export type SystemNode =
  | 'studio' // About/positioning
  | 'work' // Portfolio/archive
  | 'services' // Capabilities
  | 'tools' // Products/instruments
  | 'journal' // Content/archive
  | 'contact' // Inquiry
  | 'scanner' // Visibility tool
  | 'design-system' // BOS documentation
  | 'manifesto' // Principles
  | 'archive' // Legacy content
  | 'agent-layer' // Future: MCP/A2A (deferred)

/**
 * Runtime interpretation modes — how content is rendered
 */
export type InterpretationMode =
  | 'explore' // Discovery browsing
  | 'read' // Content consumption
  | 'inspect' // Design system examination
  | 'deconstruct' // Technical deep-dive
  | 'execute' // Tool/action mode

/**
 * Content density levels
 */
export type ContentDensity = 'low' | 'medium' | 'high'

/**
 * Motion reduction preference
 */
export type MotionMode = 'reduced' | 'normal' | 'cinematic'

/**
 * Rendering target — dual human/agent view
 */
export type Audience = 'human' | 'agent' | 'hybrid'

/**
 * Global system state — drives page rendering behaviour
 */
export interface SystemState {
  mode: InterpretationMode
  density: ContentDensity
  motion: MotionMode
  audience: Audience
}

/**
 * Default system state
 */
export const DEFAULT_SYSTEM_STATE: SystemState = {
  mode: 'explore',
  density: 'medium',
  motion: 'normal',
  audience: 'human',
}

// ============================================================================
// PRIMITIVE 2: CONTENT ATOM SCHEMAS
// ============================================================================

/**
 * Design principle categories
 */
export type PrincipleCategory =
  | 'constraint'
  | 'architecture'
  | 'motion'
  | 'performance'
  | 'accessibility'
  | 'content'

/**
 * Content lifecycle states
 */
export type ContentLifecycle = 'draft' | 'published' | 'archived' | 'deprecated'

/**
 * Visibility scope
 */
export type VisibilityScope = 'public' | 'private' | 'internal' | 'unlisted'

/**
 * Structured design principle atom
 */
export interface DesignPrinciple {
  id: string
  index: string // e.g., "01", "02"
  title: string
  category: PrincipleCategory
  body: string
  weight: 'core' | 'supporting'
  lifecycle: ContentLifecycle
  created: string // ISO 8601
  modified?: string
}

/**
 * System capability atom
 */
export interface Capability {
  id: string
  index: string
  title: string
  description: string
  category: 'identity' | 'engineering' | 'infrastructure' | 'visibility'
  lifecycle: ContentLifecycle
  link?: string
}

/**
 * Work artifact atom
 */
export interface WorkArtifact {
  id: string
  slug: string
  title: string
  role: string // e.g., "Interface System", "Brand System"
  year: string
  category: 'systems' | 'showcase' | 'infrastructure'
  description: string
  tags: string[]
  lifecycle: ContentLifecycle
  visibility: VisibilityScope
  preview?: {
    image: string
    video?: string
  }
  caseStudy?: {
    challenge: string
    approach: string
    outcome: string
  }
}

/**
 * Journal entry atom
 */
export interface JournalEntry {
  id: string
  slug: string
  title: string
  type: 'journal' | 'note' | 'insight' | 'decision'
  tags: string[]
  lifecycle: ContentLifecycle
  visibility: VisibilityScope
  created: string
  modified?: string
  body: string // MDX content
  excerpt?: string
}

/**
 * Design token atom (from BOS)
 */
export interface DesignToken {
  id: string
  category: 'color' | 'typography' | 'spacing' | 'motion' | 'geometry'
  name: string
  value: string | number
  cssVar?: string // CSS custom property name
  description?: string
}

// ============================================================================
// PRIMITIVE 3: DUAL RENDERING SCHEMAS
// ============================================================================

/**
 * Page purpose — semantic role in site architecture
 */
export type PagePurpose =
  | 'positioning' // Brand/value proposition
  | 'catalog' // Collection of items
  | 'detail' // Single item deep-dive
  | 'instrument' // Interactive tool
  | 'documentation' // Reference material
  | 'transaction' // Form/inquiry

/**
 * Content block type
 */
export type ContentBlockType =
  | 'narrative' // Prose/storytelling
  | 'structured-cards' // Capability/feature grid
  | 'artifact-list' // Work items
  | 'principles-list' // Operating principles
  | 'form' // Input/transaction
  | 'data-visualization' // Charts/metrics
  | 'technical-specification' // Schema/API docs

/**
 * Page section atom — machine-readable structure
 */
export interface PageSection {
  id: string
  purpose: PagePurpose
  contentType: ContentBlockType
  heading?: string
  data?: unknown // Structured data payload
}

/**
 * Agent view — JSON mirror of page structure
 */
export interface AgentView {
  page: SystemNode
  type: 'system-node'
  canonical: string
  sections: PageSection[]
  metadata: {
    title: string
    description: string
    keywords?: string[]
    lastModified: string
  }
  entities?: {
    organization?: unknown // Schema.org Organization
    breadcrumbs?: unknown // Schema.org BreadcrumbList
    primary?: unknown // Page-specific schema (WebApplication, CreativeWork, etc.)
  }
}

/**
 * Dual render payload — contains both human and agent representations
 */
export interface DualRenderPayload<T = unknown> {
  human: {
    component: string // Component path for React rendering
    props: T
  }
  agent: AgentView
}

// ============================================================================
// PRIMITIVE 4: SYSTEM GRAPH COMPILER (SCHEMA)
// ============================================================================

/**
 * Site entity — for system-wide entity graph
 */
export type SiteEntity =
  | 'systems' // Work items categorized as systems
  | 'showcase' // Work items categorized as showcase
  | 'sectors' // Client sectors (anonymized)
  | 'capabilities' // Service offerings
  | 'principles' // Operating principles
  | 'tools' // Public instruments

/**
 * Entity node in system graph
 */
export interface EntityNode {
  id: string
  type: SiteEntity
  title: string
  description?: string
  url?: string
  children?: EntityNode[]
  metadata?: Record<string, unknown>
}

/**
 * System index — machine-readable site structure
 * Exposed at /site-index.json
 */
export interface SystemIndex {
  site: {
    name: string
    url: string
    description: string
  }
  entities: Record<SiteEntity, EntityNode[]>
  navigation: {
    primary: Array<{ label: string; url: string; node: SystemNode }>
    footer: Array<{ label: string; url: string }>
  }
  updated: string // ISO 8601 timestamp
}

/**
 * LLM context payload — structured context for AI systems
 * Exposed at /llm.json
 */
export interface LLMContextPayload {
  entity: {
    name: string
    type: string
    description: string
    url: string
    founded: string
    location: string
    contact: string
  }
  positioning: {
    tagline: string
    differentiators: string[]
    prohibitions: string[]
  }
  capabilities: Array<{
    title: string
    description: string
    category: string
  }>
  archive: {
    type: string
    count: number
    featured: Array<{
      title: string
      role: string
      year: string
    }>
  }
  citation: {
    format: string
    url: string
    canonical: string
  }
}

// ============================================================================
// UTILITIES
// ============================================================================

/**
 * Check if content is publicly visible
 */
export function isPublicContent(
  lifecycle: ContentLifecycle,
  visibility: VisibilityScope,
): boolean {
  return lifecycle === 'published' && visibility === 'public'
}

/**
 * Generate agent view from page data
 */
export function generateAgentView(
  node: SystemNode,
  canonical: string,
  sections: PageSection[],
  metadata: AgentView['metadata'],
  entities?: AgentView['entities'],
): AgentView {
  return {
    page: node,
    type: 'system-node',
    canonical,
    sections,
    metadata,
    entities,
  }
}

/**
 * Create dual render payload
 */
export function createDualPayload<T>(
  componentPath: string,
  props: T,
  agentView: AgentView,
): DualRenderPayload<T> {
  return {
    human: {
      component: componentPath,
      props,
    },
    agent: agentView,
  }
}

// ============================================================================
// TYPE GUARDS
// ============================================================================

export function isSystemNode(value: string): value is SystemNode {
  const nodes: SystemNode[] = [
    'studio',
    'work',
    'services',
    'tools',
    'journal',
    'contact',
    'scanner',
    'design-system',
    'manifesto',
    'archive',
    'agent-layer',
  ]
  return nodes.includes(value as SystemNode)
}

export function isDesignPrinciple(value: unknown): value is DesignPrinciple {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    'title' in value &&
    'category' in value
  )
}

export function isWorkArtifact(value: unknown): value is WorkArtifact {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    'slug' in value &&
    'role' in value
  )
}
