# Premium SaaS Animation System

## Overview

This document outlines the comprehensive animation system for the NeuraFlow AI landing page. All animations use only CSS Transitions, CSS Keyframes, and Web Animations API (WAAPI) with no third-party animation libraries.

## Global Animation Rules

### GPU-Accelerated Properties Only
- **Animated**: `transform`, `opacity`, `filter`
- **Never Animated**: `width`, `height`, `margin`, `padding`, `left`, `top`

### Timing Standards
- **Micro-interactions**: 150–200ms with `ease-out`
- **Layout transitions**: 300–400ms with `ease-in-out`
- **Initial load**: Completes within 500ms
- **No TTI delays**: Animations never block interaction

### Performance
- Maintains 60 FPS on modern hardware
- Uses `will-change` sparingly
- No layout thrashing
- Minimal React re-renders
- Transform3D for GPU acceleration

---

## Animations by Section

### 1. Navigation Bar

**Initial State**: Transparent, no backdrop

**On Scroll** (after 10px):
- Background: `rgba(255, 255, 255, 0.7)`
- Backdrop blur: `blur(12px)`
- Border & shadow fade in
- Duration: 350ms ease-out

**Page Load**:
- Fade in from `opacity: 0` to `1`
- Slide down from `translateY(-8px)`
- Duration: 400ms ease-out

**Button Hover**:
- Primary button: `scale(1.03)` + `translateY(-2px)` + glow
- Secondary button: `translateY(-1px)` + border glow
- Duration: 180ms ease-out

**Button Active**:
- Primary button: `scale(0.98)`

---

### 2. Hero Section

**Page Load Sequence**:
1. Navbar fades in (0ms–400ms)
2. Hero text slides up (0ms–600ms)
   - From: `translateY(30px)`, `opacity: 0`
   - To: `translateY(0)`, `opacity: 1`
3. Hero illustration fades in (200ms–800ms)
   - Delay: 200ms
4. CTA buttons appear (300ms–800ms)
   - From: `translateY(10px)`, `opacity: 0`
   - To: `translateY(0)`, `opacity: 1`

**Background Animation**:
- Animated gradient blobs with floating motion
- 8–12s animation cycle
- Very subtle movement (max 30px translate)
- Keyframes: `float`

**Mouse Interaction (Parallax)**:
- Mouse X/Y tracked with `useParallax` hook
- Background blobs respond to cursor (intensity: 1.2)
- Dashboard cards shift subtly (intensity: 0.5)
- Smooth motion with no aggressive movement

**Button Hover**:
- Primary: `scale(1.03)` + `translateY(-2px)` + shadow glow
- Secondary: Border glow + `translateY(-1px)`
- Duration: 180ms ease-out

---

### 3. Trust Section (Company Logos)

**Scroll Reveal**:
- Fade up on viewport entry
- From: `opacity: 0`, `translateY(40px)`
- To: `opacity: 1`, `translateY(0)`
- Duration: 600ms ease-out
- Trigger once

**Card Hover**:
- Filter: `grayscale(100%)` → `grayscale(0%)`
- Transform: `translateY(-3px)`
- Shadow: `0 8px 16px rgba(...0.1)`
- Duration: 200ms ease-out

---

### 4. Features Section

**Desktop: Bento Grid**

Card Hover:
- Lift: `translateY(-6px)`
- Scale: `scale(1.02)`
- Border: Color brightens + glow
- Shadow: Increases to `0 16px 40px rgba(...0.2)`
- Icon: `rotate(8deg)` + `scale(1.15)`
- Duration: 200ms ease-out

**Mobile: Accordion**

Accordion Opening:
- Max-height: 0 → 500px
- Opacity: 0 → 1
- Icon rotate: 0deg → 45deg
- Duration: 350ms `cubic-bezier(0.34, 1.56, 0.64, 1)`

Toggle Button Icon:
- `transform: rotate(45deg)` when expanded
- Smooth rotation transition

**Scroll Reveal**:
- Entire section fades up on viewport entry
- Duration: 600ms ease-out

---

### 5. Statistics Section

**Scroll Reveal**:
- Section fades up on viewport entry
- Duration: 600ms ease-out

**Count-Up Animation**:
- Uses `IntersectionObserver` to trigger
- Animates only once (hasAnimatedRef flag)
- Duration: 2000ms
- RequestAnimationFrame for smooth counting

**Card Hover**:
- Lift: `translateY(-4px)`
- No scale (keeps numbers readable)
- Duration: 200ms ease-out

---

### 6. Pricing Section

**Scroll Reveal**:
- Entire section fades up on viewport entry
- Duration: 600ms ease-out

**Recommended Plan (Highlighted)**:
- Animated pulsing glow
- Keyframes: `pulse-glow` (3s cycle)
- Box-shadow oscillates between two values

**Card Hover**:
- Lift: `translateY(-4px)`
- Shadow: Increases
- Duration: 250ms ease-out

**Billing Toggle**:
- Smooth active state transition
- 250ms `cubic-bezier(0.34, 1.56, 0.64, 1)`

**Currency Selector**:
- Price text fades on change
- `opacity: 1` → `opacity: 0` (fast)
- New price fades in
- Only price updates (no full re-render)
- Duration: 300ms ease-out

---

### 7. Testimonials Section

**Scroll Reveal**:
- Entire section fades up on viewport entry
- Duration: 600ms ease-out

**Card Hover**:
- Lift: `translateY(-6px)`
- Rotation: `rotate(0.5deg)` (subtle tilt)
- Shadow: Increases to `0 12px 40px rgba(...0.15)`
- Duration: 250ms ease-out

**Avatar Hover**:
- Scale: `scale(1.12)`
- Duration: 250ms ease-out

---

### 8. Call-To-Action Section

**Background Animation**:
- Pseudo-element with radial gradient
- Animated glow moves up/down
- Keyframes: `glow-move` (6s cycle)
- Opacity: 0.1 max

**Button Hover**:
- Primary: `scale(1.02)` + `translateY(-3px)` + glow
- Secondary: `translateY(-2px)` + inset glow
- Duration: 200ms ease-out

**Button Active**:
- Primary: `scale(0.98)`

---

### 9. Footer

**Scroll Reveal**:
- Entire footer fades up on viewport entry
- Duration: 600ms ease-out

**Link Hover**:
- Color brightness increases
- Transform: `translateX(2px)`
- Duration: 180ms ease-out

**Social Icon Hover**:
- Scale: `scale(1.1)`
- Rotate: `rotate(8deg)`
- Lift: `translateY(-3px)`
- Duration: 200ms ease-out

---

## Accessibility

### Prefers Reduced Motion

When `prefers-reduced-motion: reduce` is detected:

- ✅ **Disabled**: All floating animations, parallax, continuous motion
- ✅ **Disabled**: Scale transforms, rotations, decorative motion
- ✅ **Kept**: Essential fades, opacity changes for visibility
- ✅ **Instant**: Layout changes (not animated)

### Implementation
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Performance Optimizations

### CSS Transforms & GPU Acceleration
```css
.animated-element {
  transform: translateZ(0);
  backface-visibility: hidden;
  will-change: transform;
}
```

### React Hook Optimizations
- `useCallback` for event handlers
- `useMemo` for object literals
- `useRef` for DOM measurements
- Minimal state updates

### Animation Hooks
- `useParallax`: Smooth parallax with throttling
- `useScrollReveal`: IntersectionObserver-based reveals
- `usePageLoad`: Initial load sequence trigger
- `useCountUp`: Number animation without re-renders
- `useScrollBlur`: Scroll-triggered effects

---

## Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

All animations use standard CSS and WAAPI with no vendor prefixes needed.

---

## Development Notes

### Adding New Animations
1. Use only `transform`, `opacity`, `filter`
2. Define in CSS with keyframes or transitions
3. Keep durations under 400ms for interactions
4. Test with `prefers-reduced-motion`
5. Verify 60 FPS with DevTools Performance

### Debugging Performance
```javascript
// Performance check in console
performance.mark('animation-start');
// ... animation happens ...
performance.mark('animation-end');
performance.measure('animation', 'animation-start', 'animation-end');
```

### Testing
- Disable JavaScript and verify CSS animations work
- Test with `prefers-reduced-motion` enabled
- Profile on real devices (mobile, tablet)
- Check CLS (Cumulative Layout Shift) with Lighthouse

---

## Animation Timings Reference

| Type | Duration | Easing | Example |
|------|----------|--------|---------|
| Micro-interaction | 150–200ms | ease-out | Button hover |
| Layout transition | 300–400ms | ease-in-out | Accordion expand |
| Scroll reveal | 600ms | ease-out | Section fade-up |
| Page load | 400–600ms | ease-out | Hero sequence |
| Continuous | 6–12s | ease-in-out | Background float |
| Count-up | 2000ms | linear | Statistics |

---

## CSS Animation Examples

### Fade Up Reveal
```css
@keyframes fade-up {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### Pulsing Glow
```css
@keyframes pulse-glow {
  0%, 100% {
    box-shadow: 0 8px 32px rgba(170, 59, 255, 0.15);
  }
  50% {
    box-shadow: 0 12px 40px rgba(170, 59, 255, 0.25);
  }
}
```

### Floating Motion
```css
@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-20px);
  }
}
```

---

## Conclusion

This animation system creates a premium, cohesive experience without sacrificing performance or accessibility. All animations are intentional, subtle, and enhance the user experience without distraction.
