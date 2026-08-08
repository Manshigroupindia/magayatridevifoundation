---
name: Forest Sanctuary
colors:
  surface: '#f8f9ff'
  surface-dim: '#cedbf0'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e6eeff'
  surface-container-high: '#dde9ff'
  surface-container-highest: '#d7e3f9'
  on-surface: '#101c2c'
  on-surface-variant: '#3f4942'
  inverse-surface: '#253141'
  inverse-on-surface: '#eaf1ff'
  outline: '#6f7a71'
  outline-variant: '#bec9bf'
  surface-tint: '#0d6c44'
  primary: '#005131'
  on-primary: '#ffffff'
  primary-container: '#0b6b43'
  on-primary-container: '#94e9b6'
  inverse-primary: '#84d8a7'
  secondary: '#006d3d'
  on-secondary: '#ffffff'
  secondary-container: '#97f3b5'
  on-secondary-container: '#047240'
  tertiary: '#6d3800'
  on-tertiary: '#ffffff'
  tertiary-container: '#904b00'
  on-tertiary-container: '#ffcda8'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#a0f4c1'
  primary-fixed-dim: '#84d8a7'
  on-primary-fixed: '#002111'
  on-primary-fixed-variant: '#005231'
  secondary-fixed: '#9af6b8'
  secondary-fixed-dim: '#7ed99e'
  on-secondary-fixed: '#00210f'
  on-secondary-fixed-variant: '#00522d'
  tertiary-fixed: '#ffdcc4'
  tertiary-fixed-dim: '#ffb77f'
  on-tertiary-fixed: '#2f1500'
  on-tertiary-fixed-variant: '#6f3900'
  background: '#f8f9ff'
  on-background: '#101c2c'
  surface-variant: '#d7e3f9'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 64px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 24px
  section-gap: 120px
---

## Brand & Style
The design system for the Ma Gayatri Devi Foundation embodies a "Nature-Inspired Modernism." It is designed to evoke a sense of deep trust, environmental stewardship, and high-impact serenity. The brand personality is grounded but visionary, combining the stability of established institutions with the transparency of modern NGOs.

The aesthetic follows a **Minimalist-Glassmorphic** hybrid approach. It utilizes expansive whitespace to represent clarity of mission, while employing frosted-glass layers to suggest transparency and depth. The visual language is intentionally "breathable," avoiding clutter to allow the foundation's impact stories and imagery to command attention.

## Colors
The palette is rooted in a "Deep Forest" spectrum to signify growth and reliability. 

- **Primary (#0B6B43):** Used for brand-heavy elements, headers, and primary navigation.
- **Secondary (#2E8B57):** Used for supporting graphics, icons, and secondary actions.
- **Accent (#FF8A00):** Reserved exclusively for high-priority Call-to-Actions (CTAs) like "Donate" or "Join Us" to create a vibrant contrast against the greens.
- **Background (#F7FAF8):** A soft mint-tinted white that reduces eye strain and reinforces the organic feel.
- **Surface (#FFFFFF):** Pure white is used for cards and interactive elements to provide a clean base for glassmorphism effects.

## Typography
The typographic system pairs the editorial elegance of **Playfair Display** with the functional precision of **Inter**. 

- **Headlines:** Use Playfair Display for all headings. The high-contrast serifs convey prestige and tradition. For hero sections, use `display-lg` with tight letter spacing.
- **Body Text:** Use Inter for all long-form content and UI labels. It ensures maximum legibility across all digital interfaces.
- **Hierarchy:** Maintain clear vertical rhythm by using the defined line heights. Ensure all body text is set in the "Deep Charcoal" (#1D2939) for optimal contrast.

## Layout & Spacing
This design system utilizes a **12-column fluid grid** for desktop and a **4-column grid** for mobile. 

The philosophy is "Generous Breathing Room." Section gaps are intentionally large (120px on desktop) to separate different narratives and prevent cognitive overload. 

- **Margins:** Desktop utilizes wide 64px margins to center the eye on the content.
- **Padding:** Internal card padding should never be less than 32px to maintain the premium feel.
- **Responsibility:** On mobile, margins reduce to 24px, and typography scales down according to the defined tokens to ensure the "editorial" look remains intact without causing horizontal overflow.

## Elevation & Depth
Depth is created through a combination of **Glassmorphism** and **Ambient Shadows**.

1.  **The Glass Layer:** Overlays, navigation bars, and modal backgrounds use a `backdrop-filter: blur(12px)` with a semi-transparent surface (#FFFFFF at 70% opacity). A 1px subtle white border should be added to the top and left edges to simulate light hitting the glass.
2.  **The Shadow:** Shadows should be deep but extremely soft. Use a multi-layered shadow approach:
    - *Y-offset: 20px, Blur: 40px, Opacity: 4% (Primary Green Tinted)*
    - *Y-offset: 8px, Blur: 12px, Opacity: 4% (Neutral Tinted)*
3.  **Tonal Stacking:** Higher elevation elements (like active modals) should have increased blur intensity rather than darker shadows.

## Shapes
The shape language is organic and approachable. 

- **Primary Radius:** All standard cards and containers use a **24px** radius (`rounded-xl` equivalent).
- **Secondary Radius:** Small UI elements like inputs and tags use a **12px** radius.
- **Interactive Elements:** Primary buttons and CTA blocks use a full-pill radius to distinguish them from informational containers.

## Components
Consistent styling across components ensures the foundation's professional image.

- **Buttons:** 
    - **Primary:** Full-pill shape, #FF8A00 background, white text. No shadow on rest, subtle 8px lift on hover.
    - **Ghost:** Transparent background with a 1.5px border of #0B6B43.
- **Cards:** 
    - Use a white background with 80% opacity and a `backdrop-filter`. 
    - Apply the 24px corner radius and the multi-layered ambient shadow.
- **Input Fields:** 
    - Minimalist style. No background (transparent) or #F7FAF8. 
    - 1px border (#D0D5DD). 
    - On focus: border changes to #0B6B43 with a soft green outer glow (4px spread).
- **Progress Bars (Impact Tracking):** 
    - Use a rounded track in #E8EFEA with a #2E8B57 fill. High-impact indicators are crucial for NGO transparency.
- **Chips/Badges:** 
    - Small, 12px radius, using low-opacity versions of the Primary or Secondary colors (e.g., 10% opacity background with 100% opacity text).