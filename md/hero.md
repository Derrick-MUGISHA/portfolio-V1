# Premium GSAP Parallax Hero Section

## Overview

Build a world-class, premium hero section inspired by the provided desktop and mobile wireframes.

The hero section should create a strong first impression through modern design, immersive animations, advanced parallax effects, and enterprise-level visual polish.

The experience should feel comparable to:

- Stripe
- Vercel
- Linear
- Framer
- OpenAI
- Raycast
- Notion

The hero must be highly responsive, SEO optimized, accessible, and performance-focused.

---

# Hero Layout Structure

## Desktop Layout

```text
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  LEFT CONTENT AREA       RIGHT INTERACTIVE VISUAL AREA      │
│                                                             │
│  Headline               Floating Dashboard Cards            │
│  Description            Interactive Visual Elements         │
│  CTA Buttons            Glassmorphism Components            │
│  Statistics             Dynamic Motion Effects              │
│  Trust Badges           Background Beams Animation          │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Layout Ratio

```text
Left Section  : 50%
Right Section : 50%
```

---

## Mobile Layout

```text
┌─────────────────────┐
│ Headline            │
│ Description         │
│ CTA Buttons         │
│ Statistics          │
│ Trust Badges        │
│                     │
│ Hero Visual Area    │
│                     │
└─────────────────────┘
```

The content must stack vertically on smaller screens.

---

# Left Content Section

## Main Headline

Create a large, bold, attention-grabbing headline.

Example:

```text
Build Faster.
Scale Smarter.
Grow Without Limits.
```

### Requirements

- Maximum 3 lines
- Strong visual hierarchy
- Font weight 800–900
- Responsive typography
- Optimized readability
- High contrast

---

## Supporting Description

Position directly below the headline.

Example:

```text
Transform your business with intelligent
technology solutions designed for performance,
security, and sustainable growth.
```

### Requirements

- Maximum width 600px
- Easy to scan
- Accessibility compliant

---

## Call-To-Action Buttons

### Primary CTA

```text
Get Started
```

### Secondary CTA

```text
Learn More
```

### Requirements

- Hover effects
- Smooth transitions
- Magnetic interaction
- Animated borders
- Focus states for accessibility

---

## Statistics Section

Display animated metrics.

Example:

```text
10K+ Users
99.9% Uptime
120+ Countries
```

### Animation

- Counter animation
- Scroll-triggered reveal
- Fade-up motion
- Staggered appearance

---

## Trust Section

Display:

- Partner logos
- Client logos
- Security badges
- Certifications

Example:

```text
Trusted by industry leaders worldwide
```

---

# Right Visual Section

This area should feel alive and interactive.

The design should include:

- Floating glass cards
- Analytics dashboards
- Gradient glows
- Motion graphics
- Dynamic background effects
- Depth-based parallax layers

---

## Floating Dashboard Cards

Create multiple cards:

### Analytics Card

Display:

```text
Revenue Growth
Performance Metrics
```

### Activity Card

Display:

```text
Recent Activity
User Engagement
```

### Growth Card

Display:

```text
Growth Trends
Live Metrics
```

### Insights Card

Display:

```text
AI Insights
Business Intelligence
```

---

# Background System

## React Bits Beams

Use the provided React Bits `<Beams />` component as the visual background layer.

### Purpose

- Add depth
- Create futuristic motion
- Improve visual richness
- Support hero atmosphere

### Requirements

- Low opacity
- Smooth animation
- Positioned behind all content
- Non-interactive
- Performance optimized

---

## Gradient Mesh Background

Use layered gradients.

Example:

```css
background:
  radial-gradient(
    circle at top left,
    rgba(59, 130, 246, 0.25),
    transparent 50%
  ),
  radial-gradient(
    circle at bottom right,
    rgba(139, 92, 246, 0.25),
    transparent 50%
  ),
  linear-gradient(180deg, #020617 0%, #07111f 50%, #020617 100%);
```

---

## Decorative Elements

Include:

- Blur blobs
- Gradient glows
- Floating particles
- Soft shadows
- Dynamic lighting

---

# GSAP Animation Requirements

## Dependencies

```bash
npm install gsap
```

---

## ScrollTrigger

```javascript
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
```

---

# Entrance Animations

## Left Content Animation

Animate:

- Headline
- Description
- Buttons
- Statistics
- Trust Section

### Sequence

```text
Opacity: 0 → 1
Y: 60px → 0
Duration: 1s
Stagger: 0.15s
```

---

## Right Visual Animation

Animate:

- Dashboard Cards
- Background Glows
- Floating Elements
- Beams Overlay

### Sequence

```text
Scale: 0.8 → 1
Opacity: 0 → 1
Rotation: slight
Float Animation Start
```

---

# Parallax System

## Scroll-Based Parallax

### Background Layer

```text
Speed: 0.2x
```

### Glow Layer

```text
Speed: 0.4x
```

### Dashboard Cards

```text
Speed: 0.6x
```

### Foreground Elements

```text
Speed: 1x
```

---

## Mouse-Based Parallax

Move elements based on cursor position.

### Foreground

Highest movement.

### Midground

Medium movement.

### Background

Subtle movement.

### Requirements

Use:

```javascript
requestAnimationFrame
GSAP QuickTo
Mouse Position Tracking
```

Motion should feel smooth and premium.

---

# Floating Motion

Create continuous floating animations.

Example:

```text
translateY(-15px)
rotate(2deg)
scale(1.02)
```

Animation should repeat infinitely.

---

# Performance Requirements

## Core Web Vitals

Target:

```text
LCP < 2.5s
CLS < 0.1
INP < 200ms
```

---

## GPU Optimizations

Use:

```css
transform
opacity
will-change
```

Avoid:

```css
top
left
width
height
```

animations.

---

## Lazy Loading

Lazy load:

- Images
- Dashboard illustrations
- Heavy animations
- Three.js effects

---

## Asset Optimization

Use:

```text
SVG
WebP
AVIF
```

where possible.

---

# Accessibility

Must support:

- WCAG AA
- Keyboard navigation
- Focus states
- Screen readers
- Proper ARIA labels
- Semantic HTML

---

# Semantic Structure

Use:

```html
<header>
  <nav>
    <main>
      <section>
        <article>
          <footer></footer>
        </article>
      </section>
    </main>
  </nav>
</header>
```

---

# SEO Requirements

## Metadata

Generate:

```html
<title>
<meta name="description">
<meta name="keywords">
<meta property="og:title">
<meta property="og:description">
<meta property="og:image">
<meta property="og:url">
<meta property="twitter:card">
```

---

## Structured Data

Add JSON-LD:

```json
{
  "@context": "https://schema.org",
  "@type": "Organization"
}
```

Include:

- Organization
- Website
- WebPage

---

# Responsive Breakpoints

```text
Mobile      320px+
Tablet      768px+
Laptop      1024px+
Desktop     1440px+
UltraWide   1920px+
```

---

# Recommended Tech Stack

```text
Next.js 15
React 19
TypeScript
Tailwind CSS
GSAP
ScrollTrigger
React Bits Beams
Framer Motion (Optional)
```

---

# Visual Style

The final hero section should feel:

- Premium
- Modern
- Enterprise-grade
- Interactive
- High-performance
- Elegant
- Futuristic
- Conversion-focused
- Accessible
- SEO Optimized

The left side must communicate the product value clearly while the right side delivers an immersive visual experience using GSAP animations, floating dashboard cards, advanced parallax motion, gradient lighting effects, glassmorphism, and the React Bits Beams background system.

here is the images

![mobile](<Mobile Page.png>) ![desktop](<Landing page Pc.png>)
