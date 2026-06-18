/**
 * BRITTEK DESIGN TOKENS
 *
 * BOS (Brittek Operating System) — UDES v2026.1 Light Editorial Paper Edition
 * Extracted from globals.css, structured as atomized design tokens.
 *
 * Place in: lib/system/tokens.ts
 */

import type { DesignToken } from './constitution'

// ============================================================================
// COLOR TOKENS
// ============================================================================

export const colorTokens: DesignToken[] = [
  // Paper surfaces
  {
    id: 'color-paper-50',
    category: 'color',
    name: 'Paper 50',
    value: '#F7F4ED',
    cssVar: '--paper-50',
    description: 'Primary canvas/background — light editorial paper',
  },
  {
    id: 'color-paper-100',
    category: 'color',
    name: 'Paper 100',
    value: '#F1ECE2',
    cssVar: '--paper-100',
    description: 'Secondary paper tone',
  },
  {
    id: 'color-paper-200',
    category: 'color',
    name: 'Paper 200',
    value: '#ECE6DA',
    cssVar: '--paper-200',
    description: 'Tertiary paper tone — elevated surfaces',
  },

  // Ink (text/foreground)
  {
    id: 'color-ink-100',
    category: 'color',
    name: 'Ink 100',
    value: '#181818',
    cssVar: '--ink-100',
    description: 'Primary text — high contrast',
  },
  {
    id: 'color-ink-200',
    category: 'color',
    name: 'Ink 200',
    value: '#3B3B3B',
    cssVar: '--ink-200',
    description: 'Secondary text',
  },
  {
    id: 'color-ink-300',
    category: 'color',
    name: 'Ink 300',
    value: '#6E6E6E',
    cssVar: '--ink-300',
    description: 'Tertiary text — labels/metadata',
  },
  {
    id: 'color-ink-400',
    category: 'color',
    name: 'Ink 400',
    value: '#999999',
    cssVar: '--ink-400',
    description: 'Disabled/inactive text',
  },
  {
    id: 'color-ink-500',
    category: 'color',
    name: 'Ink 500',
    value: '#BBBBBB',
    cssVar: '--ink-500',
    description: 'Subtle text',
  },

  // Accent
  {
    id: 'color-accent',
    category: 'color',
    name: 'Accent',
    value: '#FE4A02',
    cssVar: '--accent',
    description: 'Brittek orange — primary brand accent',
  },

  // Semantic colors
  {
    id: 'color-pass',
    category: 'color',
    name: 'Pass',
    value: '#3F8F5F',
    cssVar: '--pass',
    description: 'Success/validation state',
  },
  {
    id: 'color-warn',
    category: 'color',
    name: 'Warn',
    value: '#C28C1A',
    cssVar: '--warn',
    description: 'Warning state',
  },
  {
    id: 'color-fail',
    category: 'color',
    name: 'Fail',
    value: '#C84A42',
    cssVar: '--fail',
    description: 'Error/failure state',
  },

  // Structural colors (borders, dividers)
  {
    id: 'color-border',
    category: 'color',
    name: 'Border',
    value: 'rgba(0, 0, 0, 0.07)',
    cssVar: '--border',
    description: 'Primary border/divider',
  },
  {
    id: 'color-border-2',
    category: 'color',
    name: 'Border 2',
    value: 'rgba(0, 0, 0, 0.13)',
    cssVar: '--border-2',
    description: 'Emphasized border',
  },
]

// ============================================================================
// TYPOGRAPHY TOKENS
// ============================================================================

export const typographyTokens: DesignToken[] = [
  // Font families
  {
    id: 'font-sans',
    category: 'typography',
    name: 'Sans Serif',
    value: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    cssVar: '--f-sans',
    description: 'Body text — Inter',
  },
  {
    id: 'font-display',
    category: 'typography',
    name: 'Display',
    value: "'Inter Tight', 'Inter', -apple-system, sans-serif",
    cssVar: '--f-display',
    description: 'Headlines/display — Inter Tight',
  },
  {
    id: 'font-mono',
    category: 'typography',
    name: 'Monospace',
    value: "'Geist Mono', ui-monospace, 'SF Mono', monospace",
    cssVar: '--f-mono',
    description: 'Code/metadata — Geist Mono',
  },

  // Font sizes (display)
  {
    id: 'font-size-display',
    category: 'typography',
    name: 'Display Size',
    value: 'clamp(44px, 7vw, 96px)',
    description: 'Large hero headlines',
  },
  {
    id: 'font-size-section',
    category: 'typography',
    name: 'Section Heading',
    value: 'clamp(26px, 3.2vw, 44px)',
    description: 'Section headers',
  },

  // Body sizes
  {
    id: 'font-size-body-lg',
    category: 'typography',
    name: 'Body Large',
    value: 'clamp(17px, 1.8vw, 21px)',
    description: 'Large body text',
  },
  {
    id: 'font-size-body-sm',
    category: 'typography',
    name: 'Body Small',
    value: '14px',
    description: 'Small body text',
  },

  // Metadata/labels
  {
    id: 'font-size-meta',
    category: 'typography',
    name: 'Metadata',
    value: '10px',
    description: 'Labels/tags/metadata',
  },

  // Line heights
  {
    id: 'line-height-display',
    category: 'typography',
    name: 'Display Line Height',
    value: 0.93,
    description: 'Tight leading for display text',
  },
  {
    id: 'line-height-body',
    category: 'typography',
    name: 'Body Line Height',
    value: 1.58,
    description: 'Comfortable reading line height',
  },

  // Letter spacing
  {
    id: 'letter-spacing-display',
    category: 'typography',
    name: 'Display Tracking',
    value: '-0.035em',
    description: 'Tight tracking for display',
  },
  {
    id: 'letter-spacing-mono',
    category: 'typography',
    name: 'Mono Tracking',
    value: '0.13em',
    description: 'Wide tracking for mono labels',
  },
]

// ============================================================================
// SPACING TOKENS
// ============================================================================

export const spacingTokens: DesignToken[] = [
  {
    id: 'spacing-nav-height',
    category: 'spacing',
    name: 'Navigation Height',
    value: '48px',
    cssVar: '--nav-height',
    description: 'Fixed header height',
  },
  {
    id: 'spacing-container-max',
    category: 'spacing',
    name: 'Container Max Width',
    value: '1280px',
    cssVar: '--container',
    description: 'Maximum content width',
  },
  {
    id: 'spacing-section-padding-mobile',
    category: 'spacing',
    name: 'Section Padding (Mobile)',
    value: '80px',
    description: 'Vertical section spacing (mobile)',
  },
  {
    id: 'spacing-section-padding-desktop',
    category: 'spacing',
    name: 'Section Padding (Desktop)',
    value: '112px',
    description: 'Vertical section spacing (desktop)',
  },
]

// ============================================================================
// GEOMETRY TOKENS
// ============================================================================

export const geometryTokens: DesignToken[] = [
  {
    id: 'geometry-corner-none',
    category: 'geometry',
    name: 'Sharp Corner',
    value: '0px',
    description: 'No border radius — default',
  },
  {
    id: 'geometry-corner-subtle',
    category: 'geometry',
    name: 'Subtle Corner',
    value: '2px',
    description: 'Minimal corner rounding',
  },
  {
    id: 'geometry-corner-card',
    category: 'geometry',
    name: 'Card Corner',
    value: '4px',
    description: 'Maximum border radius (rare)',
  },
]

// ============================================================================
// MOTION TOKENS
// ============================================================================

export const motionTokens: DesignToken[] = [
  {
    id: 'motion-duration-instant',
    category: 'motion',
    name: 'Instant',
    value: '0.12s',
    description: 'Immediate feedback (hover states)',
  },
  {
    id: 'motion-duration-fast',
    category: 'motion',
    name: 'Fast',
    value: '0.15s',
    description: 'Quick transitions',
  },
  {
    id: 'motion-duration-normal',
    category: 'motion',
    name: 'Normal',
    value: '0.3s',
    description: 'Standard transitions',
  },
  {
    id: 'motion-duration-slow',
    category: 'motion',
    name: 'Slow',
    value: '0.65s',
    description: 'Reveal animations',
  },
  {
    id: 'motion-easing-default',
    category: 'motion',
    name: 'Default Easing',
    value: 'ease',
    description: 'Standard easing curve',
  },
]

// ============================================================================
// TOKEN COLLECTIONS (FOR EXPORT)
// ============================================================================

export const allTokens: DesignToken[] = [
  ...colorTokens,
  ...typographyTokens,
  ...spacingTokens,
  ...geometryTokens,
  ...motionTokens,
]

/**
 * Get tokens by category
 */
export function getTokensByCategory(
  category: DesignToken['category'],
): DesignToken[] {
  return allTokens.filter(t => t.category === category)
}

/**
 * Get token by CSS variable name
 */
export function getTokenByCSSVar(cssVar: string): DesignToken | undefined {
  return allTokens.find(t => t.cssVar === cssVar)
}

/**
 * Generate CSS custom properties string
 */
export function generateCSSVariables(): string {
  return allTokens
    .filter(t => t.cssVar)
    .map(t => `  ${t.cssVar}: ${t.value};`)
    .join('\n')
}

/**
 * Export tokens as JSON (for design tools, documentation)
 */
export function exportTokensJSON(): string {
  return JSON.stringify(
    {
      colors: colorTokens,
      typography: typographyTokens,
      spacing: spacingTokens,
      geometry: geometryTokens,
      motion: motionTokens,
    },
    null,
    2,
  )
}
