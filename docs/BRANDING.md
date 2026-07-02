# OpenLedger Branding

## Ecosystem Hierarchy

```
Kovina
  └─ OPEN (Open Product Family)
       ├─ OpenLedger
       ├─ OpenPalette  ← canonical design reference
       ├─ OpenSend
       ├─ OpenProof
       └─ OpenReader
```

**Kovina** is the parent brand. All OPEN apps are independently named (Ledger, Send, Proof, Reader, Palette) and share the Open Product Family lockup in their headers.

### Kovina

- Repository: https://github.com/sparshsam/kovina
- Brand frozen at v1.0.0 (2026-07-01)
- Defines the ecosystem manifesto, shared assets, and brand standards.

### Open Product Family

All OPEN products use a consistent header lockup:

```
[app icon]  OPEN
            {ProductName}
```

- "OPEN" is always uppercase, small, faint, and sits above the product name.
- "OPEN" never has its own icon. Only the product has an icon.
- The product name is the primary identity (e.g. "Ledger", "Send", "Proof").
- The icon is always the product's monogram/app icon.
- The lockup links to the app root (`/`).

## OpenLedger Branding

- **Product name:** OpenLedger
- **Header name:** Ledger (the product name under OPEN)
- **Application name everywhere else:** OpenLedger
- **Accent color:** `#7A2F00` (rust/burnt orange)
- **Font:** Noto Sans
- **Domain:** https://ledger.kovina.org
- **Description:** Private, local-first finance tool. Warm ledger aesthetic, editorial UX.

### Design System

OpenLedger's visual design follows the **OpenProof Design Playbook** with OpenLedger-specific color palette:

- Canvas: `#F5F0E8` / dark: `#1A1612`
- Surface: `#FDFCF7` / dark: `#2A251E`
- Text: `#1A1612` / dark: `#EBE5D8`

See `src/app/globals.css` for the full custom property set.

## Header Implementation

The public header (`src/components/public-header.tsx`) uses the Open Product Family lockup:

```tsx
<Link href="/" style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0, textDecoration: "none" }}>
  <img src="/icons/ledger-icon-header.png" alt="" style={{ width: 28, height: 28, borderRadius: 8, flexShrink: 0 }} />
  <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.25 }}>
    <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--text-tertiary)", opacity: 0.5 }}>
      OPEN
    </span>
    <span style={{ fontSize: 14, fontWeight: 500, color: "var(--text)", marginTop: -2 }}>
      Ledger
    </span>
  </div>
</Link>
```

- Header icon: `public/icons/ledger-icon-header.png` (96x96, generated from `public/icons/icon-source.png`)
- Responsive: icon uses consistent sizing, text uses relative font sizes
- Hover state: product name changes to accent color via CSS (`group-hover:text-accent` if using Tailwind, or inline hover handler)

### Key Rules

1. **OPEN never has an icon.** The "OL" monogram belongs to OpenLedger. Never merge the icon with the "OPEN" typography.
2. **OpenPalette is the canonical design reference** for color tokens, spacing, and component patterns.
3. **All OPEN products** must use the same lockup structure in their headers.
4. **Responsive behavior** must be preserved — the lockup collapses gracefully on small viewports.

## See Also

- [OpenPalette](https://github.com/sparshsam/openpalette) — canonical design reference
- [OpenProof Design Playbook](./docs/superpowers/specs/design-playbook.md) — editorial design system
- `src/app/globals.css` — all design tokens
- `src/components/public-header.tsx` — header implementation
