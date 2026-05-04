# Design System Inspired by LearnForge

## 1. Visual Theme & Atmosphere

LearnForge embodies a sophisticated blend of warmth, technical precision, and understated luxury. The design system projects professionalism and trustworthiness while maintaining approachability—essential for a platform serving diverse learners from career switchers to established professionals. The aesthetic favors clean lines, purposeful whitespace, and elegant micro-interactions that guide users through their learning journey. Deep, rich accent colors convey expertise and ambition, while warm neutrals create an inviting atmosphere that encourages sustained engagement. The visual language balances technical sophistication with human-centered design, reinforcing that behind every course is genuine expertise and career transformation.

**Key Characteristics**
- Premium yet accessible; luxurious but not elitist
- Technical precision expressed through refined typography and deliberate spacing
- Warm color palette grounded in earth tones and sophisticated jewel accents
- Generous whitespace emphasizing focus and clarity
- Subtle depth and layering creating visual hierarchy without heaviness
- Human-centric micro-interactions and thoughtful motion principles
- Consistent use of elevated components suggesting quality and credibility

## 2. Color Palette & Roles

### Primary
- **LearnForge Teal** (`#1B7F7E`): Primary brand color; call-to-action buttons, active states, primary navigation highlights. Conveys trust and professional growth.
- **Luxe Gold** (`#D4A574`): Accent gold for premium features, achievements, and milestone celebrations. Reflects the luxury brand personality.
- **Deep Navy** (`#2C3E50`): Primary text color, headers, and dark UI elements. Provides strong contrast and technical gravitas.

### Accent Colors
- **Warm Coral** (`#E8745B`): Secondary CTA, alerts, important notifications. Energetic yet warm; maintains brand personality.
- **Sage Green** (`#6B9B8B`): Success states, completion indicators, positive feedback. Calm and nurturing.
- **Soft Lavender** (`#9B8BB5`): Learning-in-progress states, informational elements. Creative and aspirational.
- **Vibrant Purple** (`#7C5295`): Interactive hover states, course categories, premium badges. Sophisticated and dynamic.

### Interactive
- **Link Blue** (`#0D7C8F`): Hyperlinks and underline states. Distinct from primary for scanability.
- **Hover Teal** (`#15A39D`): Enhanced primary on hover; maintains warmth with increased brightness.
- **Disabled Gray** (`#BDBDBD`): Inactive buttons and form fields. Signals unavailability without harshness.

### Neutral Scale
- **Off-White Background** (`#F9F8F6`): Primary page background. Warm, subtle warmth over pure white.
- **Light Taupe** (`#E8E4E0`): Secondary backgrounds, subtle dividers, card backgrounds.
- **Medium Gray** (`#A09B95`): Tertiary text, placeholder text, secondary metadata.
- **Dark Gray** (`#5A5450`): Secondary text, descriptions, lighter headings.

### Surface & Borders
- **Border Soft** (`#D9D4CE`): Subtle borders around cards, inputs, and containers. Maintains visual separation without harshness.
- **Border Emphasis** (`#B8B0A4`): Stronger borders for focus states and active elements.
- **Surface White** (`#FFFFFF`): Card surfaces, modals, dropdowns. Pure white for maximum contrast and clarity.

### Shadow Colors
- **Shadow Base** (`#2C3E50` at 8% opacity): Soft shadows for elevation and depth.
- **Shadow Emphasis** (`#2C3E50` at 12% opacity): Stronger shadows for prominent elevation layers.

## 3. Typography Rules

### Font Family
**Primary Font:** Inter (Google Fonts) — clean, contemporary, and highly legible at all sizes. Technical personality with warmth through generous letterspacing.
Fallback stack: `Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`

**Secondary Font:** Merriweather (Google Fonts) — elegant serif for premium contexts, course titles, and learning content headers. Conveys expertise and sophistication.
Fallback stack: `Merriweather, 'Times New Roman', serif`

**Code Font:** JetBrains Mono (Google Fonts) — monospace for technical content, code snippets, and inline code. Maintains consistency across technical learning materials.
Fallback stack: `'JetBrains Mono', 'Courier New', monospace`

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
|------|------|------|--------|-------------|-----------------|-------|
| Display / Hero | Merriweather | 48px | 400 | 1.2 | -0.5px | Page titles, hero sections |
| H1 Heading | Merriweather | 40px | 400 | 1.25 | -0.3px | Major section headers |
| H2 Heading | Merriweather | 32px | 400 | 1.3 | -0.2px | Course detail titles, module headers |
| H3 Heading | Merriweather | 28px | 400 | 1.35 | 0px | Subsection headers, card titles |
| H4 Heading | Inter | 20px | 600 | 1.4 | 0px | Component titles, emphasis text |
| H5 Heading | Inter | 16px | 600 | 1.4 | 0.25px | Smaller headers, badges |
| H6 Heading | Inter | 14px | 700 | 1.4 | 0.5px | Micro-headers, metadata labels |
| Body Large | Inter | 18px | 400 | 1.6 | 0.2px | Primary body text, descriptions |
| Body Regular | Inter | 16px | 400 | 1.6 | 0.15px | Standard body copy, lesson content |
| Body Small | Inter | 14px | 400 | 1.5 | 0.1px | Secondary text, helper text |
| Caption | Inter | 12px | 500 | 1.4 | 0.3px | Labels, timestamps, metadata |
| Button | Inter | 16px | 600 | 1.5 | 0.5px | All button text |
| Link | Inter | 16px | 500 | 1.6 | 0.15px | Hyperlinks, inline CTAs |
| Code Block | JetBrains Mono | 14px | 400 | 1.5 | 0px | Code snippets and pre-formatted text |
| Inline Code | JetBrains Mono | 14px | 400 | 1.5 | 0px | Code references within text |

### Principles
- **Hierarchy through typography, not size alone:** Serif fonts convey premium content; sans-serif conveys action and interface.
- **Generous line heights (1.5–1.6) support readability** across diverse learning content and accessibility.
- **Letter spacing increases slightly at smaller sizes** to maintain legibility and luxury feel.
- **Weight variation drives emphasis:** 400 for reading, 600 for interface elements, 700 for micro-labels.
- **Serif fonts reserved for content and headers** reinforce expertise; sans-serif for interactive elements maintains technical precision.

## 4. Component Stylings

### Buttons

#### Primary Button
- **Background:** `#1B7F7E`
- **Text Color:** `#FFFFFF`
- **Font:** Inter, 16px, 600
- **Padding:** `12px 28px`
- **Border Radius:** `6px`
- **Border:** None
- **Box Shadow:** `0 2px 8px rgba(27, 127, 126, 0.15)`
- **Hover State:** Background `#15A39D`, Box Shadow `0 4px 12px rgba(27, 127, 126, 0.25)`
- **Active State:** Background `#146B6A`, Box Shadow `0 1px 4px rgba(27, 127, 126, 0.2)`
- **Disabled State:** Background `#BDBDBD`, Text Color `#FFFFFF`, Cursor not-allowed
- **Focus State:** Border `2px solid #1B7F7E`, Outline offset `2px`

#### Secondary Button
- **Background:** `#E8E4E0`
- **Text Color:** `#2C3E50`
- **Font:** Inter, 16px, 600
- **Padding:** `12px 28px`
- **Border Radius:** `6px`
- **Border:** `1px solid #D9D4CE`
- **Box Shadow:** `0 1px 2px rgba(44, 62, 80, 0.08)`
- **Hover State:** Background `#DDD5CC`, Border `1px solid #B8B0A4`
- **Active State:** Background `#CCC0B3`, Border `1px solid #A09B95`
- **Disabled State:** Background `#F5F1ED`, Text Color `#BDBDBD`, Cursor not-allowed
- **Focus State:** Border `2px solid #5A5450`

#### Ghost Button (Text + Icon)
- **Background:** Transparent
- **Text Color:** `#1B7F7E`
- **Font:** Inter, 16px, 600
- **Padding:** `12px 16px`
- **Border Radius:** `6px`
- **Border:** None
- **Box Shadow:** None
- **Hover State:** Background `#F9F8F6`, Text Color `#15A39D`
- **Active State:** Background `#E8E4E0`, Text Color `#146B6A`
- **Disabled State:** Text Color `#BDBDBD`, Cursor not-allowed
- **Focus State:** Border `2px solid #1B7F7E`, Outline offset `2px`

#### Accent Button (Premium / Special CTA)
- **Background:** `#D4A574`
- **Text Color:** `#FFFFFF`
- **Font:** Inter, 16px, 600
- **Padding:** `12px 28px`
- **Border Radius:** `6px`
- **Border:** None
- **Box Shadow:** `0 2px 8px rgba(212, 165, 116, 0.2)`
- **Hover State:** Background `#C89557`, Box Shadow `0 4px 12px rgba(212, 165, 116, 0.3)`
- **Active State:** Background `#B8873F`
- **Disabled State:** Background `#BDBDBD`, Text Color `#FFFFFF`
- **Focus State:** Border `2px solid #D4A574`

#### Button Sizes
- **Large:** Padding `16px 32px`, Font Size 18px
- **Small:** Padding `8px 16px`, Font Size 14px
- **Icon-only:** Padding `12px 12px`, Min-width 48px, Min-height 48px (touch target)

### Cards & Containers

#### Standard Card
- **Background:** `#FFFFFF`
- **Border:** `1px solid #D9D4CE`
- **Border Radius:** `8px`
- **Padding:** `24px`
- **Box Shadow:** `0 2px 8px rgba(44, 62, 80, 0.08)`
- **Hover State:** Box Shadow `0 8px 16px rgba(44, 62, 80, 0.12)`, Transform `translateY(-2px)`
- **Transition:** All properties over `200ms ease-out`

#### Premium Card (Course / Learning Material)
- **Background:** `#FFFFFF`
- **Border:** `2px solid #D4A574`
- **Border Radius:** `8px`
- **Padding:** `24px`
- **Box Shadow:** `0 4px 12px rgba(212, 165, 116, 0.15)`
- **Hover State:** Box Shadow `0 8px 20px rgba(212, 165, 116, 0.2)`, Transform `translateY(-3px)`
- **Header Accent Bar:** Top border `4px solid #D4A574`

#### Glass Container (Overlay / Modal Background)
- **Background:** `rgba(255, 255, 255, 0.95)`
- **Backdrop Filter:** `blur(8px)`
- **Border Radius:** `12px`
- **Padding:** `32px`
- **Box Shadow:** `0 8px 32px rgba(44, 62, 80, 0.2)`

#### Progress Card (Learning Progress)
- **Background:** `#FFFFFF`
- **Border-left:** `4px solid #1B7F7E`
- **Border Radius:** `8px`
- **Padding:** `16px 20px`
- **Box Shadow:** `0 1px 4px rgba(44, 62, 80, 0.06)`

#### Completion Card (Success State)
- **Background:** `#F0F8F7`
- **Border-left:** `4px solid #6B9B8B`
- **Border Radius:** `8px`
- **Padding:** `16px 20px`
- **Accent Icon Color:** `#6B9B8B`

### Inputs & Forms

#### Text Input / Textarea
- **Background:** `#FFFFFF`
- **Text Color:** `#2C3E50`
- **Border:** `1px solid #D9D4CE`
- **Border Radius:** `6px`
- **Padding:** `12px 16px`
- **Font:** Inter, 16px, 400
- **Focus State:** Border `2px solid #1B7F7E`, Box Shadow `0 0 0 3px rgba(27, 127, 126, 0.1)`
- **Hover State:** Border `1px solid #B8B0A4`
- **Disabled State:** Background `#E8E4E0`, Border `1px solid #D9D4CE`, Color `#A09B95`
- **Error State:** Border `2px solid #E8745B`, Box Shadow `0 0 0 3px rgba(232, 116, 91, 0.1)`
- **Placeholder Text:** Color `#A09B95`, Font Style italic

#### Checkbox
- **Size:** 20px × 20px
- **Border:** `2px solid #D9D4CE`
- **Border Radius:** `4px`
- **Background:** `#FFFFFF`
- **Checked Background:** `#1B7F7E`
- **Checked Icon:** `✓` in `#FFFFFF`
- **Focus State:** Border `2px solid #1B7F7E`, Box Shadow `0 0 0 3px rgba(27, 127, 126, 0.1)`
- **Hover State:** Border `2px solid #B8B0A4`
- **Disabled State:** Background `#E8E4E0`, Border `1px solid #BDBDBD`

#### Radio Button
- **Size:** 20px × 20px
- **Border:** `2px solid #D9D4CE`
- **Border Radius:** `50%`
- **Background:** `#FFFFFF`
- **Checked Border:** `2px solid #1B7F7E`
- **Checked Inner Circle:** 8px circle, `#1B7F7E`
- **Focus State:** Box Shadow `0 0 0 3px rgba(27, 127, 126, 0.1)`
- **Hover State:** Border `2px solid #B8B0A4`

#### Select Dropdown
- **Background:** `#FFFFFF`
- **Border:** `1px solid #D9D4CE`
- **Border Radius:** `6px`
- **Padding:** `12px 16px`
- **Font:** Inter, 16px, 400
- **Icon Color:** `#A09B95`
- **Focus State:** Border `2px solid #1B7F7E`, Box Shadow `0 0 0 3px rgba(27, 127, 126, 0.1)`
- **Option Hover:** Background `#F0F8F7`, Text Color `#1B7F7E`

#### Form Label
- **Font:** Inter, 14px, 600
- **Color:** `#2C3E50`
- **Margin Bottom:** `8px`
- **Display:** Block
- **Required Indicator:** `*` in `#E8745B`

#### Helper Text
- **Font:** Inter, 12px, 400
- **Color:** `#A09B95`
- **Margin Top:** `6px`
- **Display:** Block

#### Error Message
- **Font:** Inter, 12px, 500
- **Color:** `#E8745B`
- **Margin Top:** `6px`
- **Display:** Block
- **Icon:** Warning icon in `#E8745B`, 16px

#### Toggle Switch
- **Width:** 48px, Height 28px
- **Background (Off):** `#D9D4CE`
- **Background (On):** `#1B7F7E`
- **Thumb:** 24px circle, `#FFFFFF`
- **Thumb Position (Off):** 2px from left
- **Thumb Position (On):** 22px from left
- **Transition:** All properties over `300ms ease-in-out`
- **Focus State:** Box Shadow `0 0 0 3px rgba(27, 127, 126, 0.1)`

### Navigation

#### Top Navigation Bar
- **Background:** `#FFFFFF`
- **Border-bottom:** `1px solid #D9D4CE`
- **Height:** `64px`
- **Padding:** `0 32px`
- **Box Shadow:** `0 2px 8px rgba(44, 62, 80, 0.08)`

#### Navigation Link (Inactive)
- **Font:** Inter, 16px, 500
- **Color:** `#5A5450`
- **Padding:** `8px 12px`
- **Text Decoration:** None
- **Transition:** Color over `200ms ease`

#### Navigation Link (Active)
- **Font:** Inter, 16px, 600
- **Color:** `#1B7F7E`
- **Padding:** `8px 12px`
- **Border-bottom:** `2px solid #1B7F7E`
- **Text Decoration:** None

#### Navigation Link Hover
- **Color:** `#15A39D`
- **Background:** `#F9F8F6`
- **Border Radius:** `4px`

#### Sidebar Navigation (Authenticated Users)
- **Width:** 280px
- **Background:** `#F9F8F6`
- **Border-right:** `1px solid #D9D4CE`
- **Padding:** `24px 0`

#### Sidebar Navigation Item
- **Font:** Inter, 14px, 500
- **Color:** `#5A5450`
- **Padding:** `12px 16px`
- **Margin:** `4px 8px`
- **Border Radius:** `6px`
- **Hover State:** Background `#E8E4E0`, Color `#2C3E50`
- **Active State:** Background `#1B7F7E`, Color `#FFFFFF`, Font Weight 600
- **Focus State:** Border `2px solid #1B7F7E`, Outline offset `-2px`

#### Breadcrumb Navigation
- **Font:** Inter, 14px, 400
- **Color:** `#A09B95`
- **Separator:** `/` character, Padding 0px 8px
- **Last Item (Active):** Color `#2C3E50`, Font Weight 600
- **Link Hover:** Color `#1B7F7E`, Text Decoration underline

#### Dropdown Menu
- **Background:** `#FFFFFF`
- **Border:** `1px solid #D9D4CE`
- **Border Radius:** `6px`
- **Padding:** `8px 0`
- **Box Shadow:** `0 4px 16px rgba(44, 62, 80, 0.12)`
- **Min-width:** `160px`
- **Z-index:** 1000

#### Dropdown Menu Item
- **Font:** Inter, 14px, 500
- **Color:** `#2C3E50`
- **Padding:** `10px 16px`
- **Hover State:** Background `#F9F8F6`, Color `#1B7F7E`
- **Disabled State:** Color `#BDBDBD`, Cursor not-allowed

### Badges & Labels

#### Badge (Default)
- **Background:** `#E8E4E0`
- **Text Color:** `#2C3E50`
- **Font:** Inter, 12px, 600
- **Padding:** `4px 12px`
- **Border Radius:** `12px`
- **Display:** Inline-block

#### Badge (Success)
- **Background:** `#E6F4F2`
- **Text Color:** `#6B9B8B`
- **Font:** Inter, 12px, 600
- **Padding:** `4px 12px`
- **Border Radius:** `12px`

#### Badge (Alert / Warning)
- **Background:** `#FDEEE9`
- **Text Color:** `#E8745B`
- **Font:** Inter, 12px, 600
- **Padding:** `4px 12px`
- **Border Radius:** `12px`

#### Badge (Premium / Gold)
- **Background:** `#FEF5E8`
- **Text Color:** `#D4A574`
- **Font:** Inter, 12px, 600, Letter Spacing 0.5px
- **Padding:** `4px 12px`
- **Border Radius:** `12px`
- **Border:** `1px solid #D4A574`

#### Status Badge (In Progress)
- **Background:** `#F0E8FF`
- **Text Color:** `#7C5295`
- **Font:** Inter, 12px, 600
- **Padding:** `4px 12px`
- **Border Radius:** `12px`

### Tabs

#### Tab List Container
- **Background:** `#F9F8F6`
- **Border-bottom:** `1px solid #D9D4CE`
- **Padding:** `0 24px`
- **Display:** Flex
- **Gap:** `0`

#### Tab Button (Inactive)
- **Font:** Inter, 16px, 500
- **Color:** `#A09B95`
- **Padding:** `16px 20px`
- **Background:** Transparent
- **Border:** None
- **Border-bottom:** `3px solid transparent`
- **Cursor:** Pointer
- **Transition:** All over `200ms ease`

#### Tab Button (Active)
- **Font:** Inter, 16px, 600
- **Color:** `#1B7F7E`
- **Padding:** `16px 20px`
- **Background:** Transparent
- **Border-bottom:** `3px solid #1B7F7E`
- **Box Shadow:** None

#### Tab Button Hover
- **Color:** `#1B7F7E`
- **Background:** `#E8E4E0` (subtle)

### Modals & Dialogs

#### Modal Container
- **Background:** `#FFFFFF`
- **Border Radius:** `8px`
- **Padding:** `32px`
- **Box Shadow:** `0 10px 40px rgba(44, 62, 80, 0.2)`
- **Max-width:** `600px`
- **Width:** 90% on mobile, 100% up to max-width
- **Z-index:** 2000

#### Modal Header
- **Font:** Merriweather, 28px, 400
- **Color:** `#2C3E50`
- **Margin Bottom:** `24px`
- **Display:** Flex
- **Justify Content:** Space-between
- **Align Items:** Center

#### Modal Close Button
- **Background:** Transparent
- **Border:** None
- **Font Size:** 24px
- **Color:** `#A09B95`
- **Cursor:** Pointer
- **Hover State:** Color `#2C3E50`

#### Modal Footer
- **Margin Top:** `32px`
- **Padding Top:** `24px`
- **Border-top:** `1px solid #D9D4CE`
- **Display:** Flex
- **Gap:** `12px`
- **Justify Content:** Flex-end

#### Modal Overlay (Backdrop)
- **Background:** `rgba(44, 62, 80, 0.5)`
- **Backdrop Filter:** `blur(4px)`
- **Position:** Fixed
- **Z-index:** 1999

## 5. Layout Principles

### Spacing System

**Base Unit:** 8px

**Scale:**
- `4px` (0.5 unit) — Micro-adjustments, internal component spacing
- `8px` (1 unit) — Tight grouping, button padding (vertical)
- `12px` (1.5 units) — Button padding (horizontal), form field gaps
- `16px` (2 units) — Standard gap between elements, component padding
- `20px` (2.5 units) — Card padding vertical, moderate separation
- `24px` (3 units) — Large padding, section spacing
- `32px` (4 units) — Generous container padding, major sections
- `40px` (5 units) — Between major page sections
- `48px` (6 units) — Top margin for new major sections
- `56px` (7 units) — Large vertical rhythm breaks
- `64px` (8 units) — Page-level vertical breathing

**Usage Contexts:**
- **Component Internal:** 8px–16px (buttons, badges, inputs)
- **Between Inline Elements:** 12px–16px (form groups, button groups)
- **Card / Container Padding:** 24px–32px
- **Section Separation:** 48px–64px (vertical)
- **Page Gutters:** 32px (desktop), 20px (tablet), 16px (mobile)

### Grid & Container

**Max Container Width:** `1200px`
- Provides generous whitespace on ultra-wide displays
- Maintains readability and visual balance

**Column Structure:** 12-column grid
- Enables flexible layouts (3, 4, 6, 12 column arrangements)
- Consistent alignment across sections

**Container Padding (Horizontal):**
- Desktop (1200px+): `32px` left and right
- Tablet (768px–1199px): `24px` left and right
- Mobile (<768px): `16px` left and right

**Gutter Between Columns:** `24px`
- Maintains separation while enabling logical grouping
- Generous enough for content breathing room

**Section Patterns:**
- **Hero Section:** Full-width background with contained text/image (max 1200px content)
- **Grid Section:** Cards arranged in responsive columns (3 columns desktop, 2 tablet, 1 mobile)
- **Two-Column Section:** Image + text or vice versa (1:1 aspect ratio on mobile)
- **List Section:** Full-width row items with consistent height

### Whitespace Philosophy

LearnForge employs **generous, intentional whitespace** to project luxury and support cognitive focus. Whitespace is not empty; it is active breathing room that:
- Separates content hierarchies without visual clutter
- Guides eye flow and reading progression
- Supports accessibility by reducing cognitive load
- Reinforces the premium, unhurried brand personality
- Enables quick scanning of dense course catalogs and dashboard data

Minimum whitespace is avoided. Content is never crowded. Every section benefits from clear spatial separation.

### Border Radius Scale

- `0px` — Rare; only for design system clarity (full-bleed backgrounds)
- `4px` — Small interactive elements, subtle rounding on minimal components
- `6px` — Standard buttons, inputs, modals, card corners
- `8px` — Primary cards, standard components, visual comfort
- `12px` — Large containers, modal overlays, prominent cards
- `16px` — Extra-large containers (rare), full-page sections
- `50%` — Circular elements (avatars, badges, toggle thumbs)

**Component-Specific Radius:**
- Buttons: `6px`
- Cards: `8px`
- Inputs: `6px`
- Modals: `8px`
- Containers: `8px` (default), `12px` (emphasized)
- Avatars: `50%` (circles) or `8px` (rounded squares)
- Badges: `12px`
- Progress indicators: `4px` (track) to `50%` (round endpoints)

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| **Flat (0)** | No shadow, `box-shadow: none` | Flat backgrounds, subtle text, disabled states |
| **Raised (1)** | `0 1px 2px rgba(44, 62, 80, 0.08)` | Inputs, form elements, subtle layer separation |
| **Card (2)** | `0 2px 8px rgba(44, 62, 80, 0.08)` | Standard cards, regular containers |
| **Elevated (3)** | `0 4px 12px rgba(44, 62, 80, 0.12)` | Hover states, prominent cards, dropdowns |
| **Modal (4)** | `0 8px 32px rgba(44, 62, 80, 0.2)` | Modals, dialogs, overlay containers |
| **Premium (5)** | `0 4px 12px rgba(212, 165, 116, 0.15)` | Premium course cards, gold-accented components |
| **Floating (6)** | `0 10px 40px rgba(44, 62, 80, 0.2)` | Top-level modals, floating action buttons |

**Shadow Philosophy:**

LearnForge uses subtle, color-sensitive shadows to create **soft elevation** rather than harsh depth. Shadows incorporate the brand color palette—teal-tinted shadows for primary elevation, gold-tinted for premium components. This creates visual cohesion and reinforces the warm, sophisticated aesthetic. Shadows never dominate; they whisper depth through refinement, not boldness.

Hover states use +1 level shadow increase (e.g., card shadow moves from Level 2 to Level 3) combined with gentle `transform: translateY(-2px)` for tactile feedback. This creates responsive interactivity without jarring visual shifts.

## 7. Do's and Don'ts

### Do
- **Prioritize readability.** Test typography at all sizes; maintain minimum 16px for body text.
- **Use color with purpose.** Every color choice should map to a semantic role or action.
- **Create breathing room.** Embrace whitespace; let content breathe. Minimum 24px margin between major sections.
- **Support accessibility.** Maintain 4.5:1 contrast ratio for text on backgrounds; use `focus-visible` states for keyboard navigation.
- **Design for touch first.** Interactive elements minimum 48px × 48px; tap targets at least 44px square on mobile.
- **Layer components thoughtfully.** Use the elevation system consistently; don't skip levels.
- **Embrace the warm palette.** Integrate gold, sage, and coral accents into CTAs and positive feedback states.
- **Use serif fonts intentionally.** Reserve Merriweather for course titles, learning content headers, and premium contexts. Never use it for UI labels or navigation.
- **Test micro-interactions.** Hover, focus, and active states should feel responsive but refined (avoid harsh color jumps).
- **Document every variant.** Buttons have 4+ states (default, hover, active, disabled); all must be specified.

### Don't
- **Don't use pure white.** Use `#F9F8F6` as primary background for warmth and luxury.
- **Don't crowd the interface.** Avoid padding <16px between independent sections.
- **Don't rely on color alone.** Combine color with icons, badges, or typography weight for signal clarity (especially for status states).
- **Don't break the 8px grid.** All spacing, padding, and sizing should be multiples of 8px for consistency.
- **Don't over-shadow.** Use shadows to suggest elevation, not to create drama. Keep Level 3+ shadows rare and purposeful.
- **Don't mix serif and sans-serif carelessly.** Maintain clear hierarchy: serifed headers (premium), sans-serif interface (technical).
- **Don't use disabled state as a visual dumping ground.** Disabled elements should feel calm and inactive, not broken.
- **Don't make focus states invisible.** All interactive elements need 2px outline or ring on focus; maintain >= 3px offset for legibility.
- **Don't rush micro-interactions.** Use 200–300ms transitions for hover/active states; 300–500ms for modal animations.
- **Don't forget keyboard navigation.** Tab order must be logical; focus states must be visible and styled.
- **Don't use the primary teal for text.** Reserve `#1B7F7E` for actionable elements and highlights; use `#2C3E50` for body text.
- **Don't create status ambiguity.** Active/completed states must use distinct colors from in-progress or pending states.

## 8. Responsive Behavior

### Breakpoints

| Breakpoint Name | Width | Max Container | Columns | Key Changes |
|-----------------|-------|----------------|---------|-------------|
| **Mobile** | 320px–767px | 100% - 32px | 1 | Single-column layout, 16px gutters, hamburger nav, stacked forms |
| **Tablet** | 768px–1023px | 100% - 48px | 2–3 | 2-column card grid, 24px gutters, collapsible sidebar, adjusted typography |
| **Desktop** | 1024px–1199px | 100% - 64px | 3–4 | 3-column card grid, full sidebar, 32px gutters, expanded content |
| **Large Desktop** | 1200px+ | 1200px (fixed) | 4+ | Max-width container, side margins, full feature set |

**Media Query Syntax:**
- Mobile first: Base styles apply to all sizes
- `@media (min-width: 768px)` — Tablet and up
- `@media (min-width: 1024px)` — Desktop and up
- `@media (min-width: 1200px)` — Large desktop

### Touch Targets

**Minimum Interactive Element Size:** `48px × 48px` (including padding)
- Buttons: 48px minimum height; width flexible
- Checkboxes/Radio buttons: 44px × 44px (larger than visual 20px)
- Icon buttons: 48px × 48px
- Links: Minimum 44px line height with generous padding
- Dropdown items: 44px minimum height
- Form inputs: 48px minimum height
- Navigation items: 44px minimum height

**Spacing Between Touch Targets:** Minimum `8px` (preferably `12px`) to avoid accidental selection.

**Hover Targets:** Desktop only. No hover states on mobile.

### Collapsing Strategy

#### Navigation
- **Desktop:** Full top nav + left sidebar (280px)
- **Tablet:** Top nav + collapsible sidebar (hamburger toggle)
- **Mobile:** Full-screen hamburger menu with overlay

#### Cards & Grid
- **Desktop:** 3-column grid (courses, modules)
- **Tablet:** 2-column grid
- **Mobile:** Single-column stack

#### Two-Column Sections
- **Desktop:** 50/50 side-by-side
- **Tablet:** 50/50 (adjust image scaling)
- **Mobile:** 100% stacked (image full-width above text)

#### Sidebar Components
- **Desktop:** Visible, 280px, right-aligned content
- **Tablet:** Collapsed by default, expandable via toggle
- **Mobile:** Hidden; content promoted to main flow or bottom drawer

#### Modals
- **Desktop:** Centered, 90% width up to 600px max
- **Tablet:** Centered, 90% width, allow scroll if content > viewport
- **Mobile:** Full-screen or bottom sheet (80vh max-height, rounded top corners)

#### Form Layouts
- **Desktop:** 2-column form with labels beside inputs
- **Tablet:** 2-column form, but tighter spacing
- **Mobile:** Single-column, labels above inputs, full-width inputs

#### Typography Scaling
- **Display (48px desktop):** Reduce to 36px (tablet), 28px (mobile)
- **H1 (40px):** Reduce to 32px (tablet), 24px (mobile)
- **Body (16px):** Maintain 16px except on small phones (320px) → 15px
- **Buttons/Form:** Maintain 16px minimum for touch-friendly tap targets

#### Padding Adjustments
- **Desktop Container:** 32px padding
- **Tablet Container:** 24px padding
- **Mobile Container:** 16px padding

#### Image Scaling
- **Desktop:** Full resolution, `object-fit: cover`
- **Tablet:** High resolution, scale down if needed
- **Mobile:** Optimized for mobile (reduce file size), full-width minus gutters

#### Breakpoint-Specific Component Changes
- **Hamburger menu appears at 1024px breakpoint**
- **Sidebar collapses at 1024px breakpoint**
- **Grid changes from 3 to 2 columns at 1024px**
- **Grid changes from 2 to 1 column at 768px**
- **Top navigation becomes sticky on mobile for easy access**

## 9. Agent Prompt Guide

### Quick Color Reference

Use these mappings for rapid prototyping and AI implementation:

- **Primary CTA Button:** LearnForge Teal (`#1B7F7E`)
- **Secondary CTA Button:** Warm Coral (`#E8745B`)
- **Premium/Gold Accent:** Luxe Gold (`#D4A574`)
- **Success/Completion:** Sage Green (`#6B9B8B`)
- **Warning/Alert:** Warm Coral (`#E8745B`)
- **In-Progress:** Soft Lavender (`#9B8BB5`)
- **Heading Text:** Deep Navy (`#2C3E50`)
- **Body Text:** Dark Gray (`#5A5450`)
- **Placeholder/Secondary Text:** Medium Gray (`#A09B95`)
- **Background (Primary):** Off-White Background (`#F9F8F6`)
- **Card/Surface:** Surface White (`#FFFFFF`)
- **Border:** Border Soft (`#D9D4CE`)
- **Link Text:** Link Blue (`#0D7C8F`)
- **Disabled State:** Disabled Gray (`#BDBDBD`)

### Iteration Guide

Follow these 12 rules for consistent, production-ready implementation:

1. **Every interactive element must have 4 states:** default, hover, active, disabled. Maintain color logic across states (e.g., Primary button hover darkens, never shifts hue).

2. **Use only the approved 8px spacing scale.** No arbitrary padding; all margins and padding are 8px multiples (`8px`, `16px`, `24px`, `32px`, etc.).

3. **Primary font is Inter; reserve Merriweather (serif) for course titles, section headers, and premium contexts only.** Never use serif for navigation, buttons, or UI labels.

4. **Box shadows must map to the elevation table.** Use `rgba(44, 62, 80, X%)` for teal-shadows or `rgba(212, 165, 116, X%)` for gold-shadows. Do not invent new shadow colors.

5. **Typography hierarchy is rigid.** Do not scale outside the defined sizes (48px, 40px, 32px, 28px, 20px, 16px, 14px, 12px). Exception: responsive scaling per breakpoint table is permitted.

6. **All touch targets must be minimum 48px × 48px.** Measure click/tap zones including padding, not visual size alone.

7. **Focus states are required for all interactive elements.** Use `outline: 2px solid #1B7F7E; outline-offset: 2px` or equivalent border styling. Never remove outlines.

8. **Border radius follows the scale: 0px, 4px, 6px, 8px, 12px, 50%.** Cards use `8px`; buttons use `6px`; avatars use `50%`. Do not use arbitrary radiuses.

9. **Form inputs must display distinct focus, hover, error, and disabled states.** Error borders are `#E8745B`; focus shadows use teal at 10% opacity.

10. **White space is a design element, not negative space.** Minimum 24px vertical gap between sections; never compress content below 16px margins. Embrace breathing room.

11. **Color contrast must meet WCAG AA standards (4.5:1 for text, 3:1 for UI).** Test all text colors on backgrounds. Dark Navy on Off-White passes; verify all custom combinations.

12. **Transitions and animations use 200ms for hover/active states, 300–500ms for modals and navigation.** Use `ease-out` or `ease-in-out` easing. Avoid `linear` except for continuous motion (e.g., loading spinners).