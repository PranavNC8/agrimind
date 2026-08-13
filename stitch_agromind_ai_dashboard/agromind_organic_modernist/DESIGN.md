---
name: AgroMind Organic Modernist
colors:
  surface: '#f9f9ff'
  surface-dim: '#d3daea'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3ff'
  surface-container: '#e7eefe'
  surface-container-high: '#e2e8f8'
  surface-container-highest: '#dce2f3'
  on-surface: '#151c27'
  on-surface-variant: '#3e4a3d'
  inverse-surface: '#2a313d'
  inverse-on-surface: '#ebf1ff'
  outline: '#6e7b6c'
  outline-variant: '#bdcaba'
  surface-tint: '#006e2d'
  primary: '#006b2c'
  on-primary: '#ffffff'
  primary-container: '#00873a'
  on-primary-container: '#f7fff2'
  inverse-primary: '#62df7d'
  secondary: '#575e70'
  on-secondary: '#ffffff'
  secondary-container: '#d9dff5'
  on-secondary-container: '#5c6274'
  tertiary: '#5a5c5d'
  on-tertiary: '#ffffff'
  tertiary-container: '#737576'
  on-tertiary-container: '#fcfdfe'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#7ffc97'
  primary-fixed-dim: '#62df7d'
  on-primary-fixed: '#002109'
  on-primary-fixed-variant: '#005320'
  secondary-fixed: '#dce2f7'
  secondary-fixed-dim: '#c0c6db'
  on-secondary-fixed: '#141b2b'
  on-secondary-fixed-variant: '#404758'
  tertiary-fixed: '#e1e3e4'
  tertiary-fixed-dim: '#c5c7c8'
  on-tertiary-fixed: '#191c1d'
  on-tertiary-fixed-variant: '#454748'
  background: '#f9f9ff'
  on-background: '#151c27'
  surface-variant: '#dce2f3'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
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
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

The design system is a fusion of precision high-tech SaaS aesthetics (Linear/Vercel) and organic reliability. It targets professional agricultural enterprises that require data-heavy insights delivered through a serene, trust-inducing interface. 

The visual style is **Corporate Modern with a Minimalist lean**. It prioritizes extreme clarity, generous whitespace, and a high-end editorial feel. By combining the rigorous grid systems of developer tools with a soft, nature-inspired palette, the design system evokes a sense of "Advanced Simplicity." The emotional response should be one of calm control—transforming complex biological and logistical data into actionable, elegant visualizations.

## Colors

The palette is grounded in a "Pure White" canvas to maximize the perception of cleanliness and space. 

- **Primary (Sage Green):** Used strategically for calls to action, success states, and data highlights. It should feel vibrant yet professional, avoiding neon tones in favor of a sophisticated "High-Tech Organic" green.
- **Secondary (Deep Charcoal):** Reserved for high-contrast typography and primary navigation elements to ensure maximum legibility and authority.
- **Neutral/Body:** A curated scale of greys used to create hierarchy. #6B7280 is the standard for long-form reading, while #E5E7EB serves as the structural "hairline" border.
- **Surface:** #F9FAFB is utilized for large container backgrounds (cards/sidebars) to subtly distinguish content layers from the pure white background.

## Typography

This design system utilizes **Inter** for all primary communication, leveraging its neutral, systematic character to mirror the reliability of the AI engine. To introduce a "high-tech" nuance, **JetBrains Mono** is used sparingly for labels, metadata, and data points, reinforcing the platform's analytical power.

- **Headlines:** Use tight letter-spacing (-0.01em to -0.02em) and heavy weights (600+) for a bold, confident appearance.
- **Body:** Standardized at 16px for optimal readability with generous line heights (1.5x) to maintain a "breathable" feel.
- **Labels:** Small caps or monospaced styling should be used for secondary information like "Last Synced" or "Sensor ID."

## Layout & Spacing

The layout follows a **Fixed-Fluid Hybrid** model. Dashboards utilize a 12-column grid on desktop with a maximum width of 1280px, centered on the screen to prevent eye-strain on ultra-wide monitors.

- **Rhythm:** A strict 4px base unit governs all spacing.
- **Margins:** Desktop views use wide 40px outer margins to evoke a premium, "gallery" feel. On mobile, this reduces to 16px to prioritize screen real estate.
- **Stacking:** Vertical spacing between cards or sections should be aggressive (32px+) to maintain the minimalist aesthetic and emphasize content independence.

## Elevation & Depth

Depth is communicated through **Tonal Layering** and **Ambient Shadows** rather than heavy borders.

1.  **Level 0 (Background):** Pure #FFFFFF.
2.  **Level 1 (Cards/Containers):** #F9FAFB background with a subtle #E5E7EB border.
3.  **Elevation (Floating):** For menus or modals, use a very diffused, low-opacity shadow (Color: #111827 at 4% alpha, Y: 12px, Blur: 24px) to create a "lifting" effect without appearing heavy.

Avoid inner shadows or harsh bevels. The interface should feel like light layers of paper floating in a clean, bright space.

## Shapes

The shape language is defined by **Large Border Radii**, specifically 12px for standard components and 16px for primary containers. This "Soft Geometric" approach balances the technical nature of the software with the organic theme of agriculture.

- **Buttons/Inputs:** 12px (rounded-lg)
- **Cards/Modals:** 16px (rounded-xl)
- **Progress Bars:** Fully rounded (pill-shaped) to represent organic growth and fluidity.

## Components

- **Buttons:** Primary buttons use a subtle vertical gradient (Primary Green to a slightly darker shade) with a 1px inner top highlight to create a "tactile-premium" feel. Text is always white (#FFFFFF) for high contrast.
- **Input Fields:** Use #F9FAFB as the fill color with a hairline #E5E7EB border. Upon focus, the border transitions to Primary Green with a soft 4px outer glow.
- **Cards:** Cards should be borderless or have a very faint #E5E7EB border. They primarily rely on the subtle #F9FAFB background to differentiate from the #FFFFFF page.
- **Progress Bars & Sliders:** Use a "Track and Fill" approach. The track is #E5E7EB, and the fill is Primary Green. Sliders use a large, white circular handle with a high-diffuse shadow.
- **Chips:** Small, pill-shaped tags with a 10% opacity version of the Primary Green as the background and full-strength green for the text.
- **Icons:** Use Lucide/Feather style icons with a 1.5pt or 2pt stroke width. Icons should always be monochromatic (#111827 or #6B7280) unless used as an active state indicator.