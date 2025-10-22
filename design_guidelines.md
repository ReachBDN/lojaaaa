# Design Guidelines: Empório Baby Kids - E-commerce Infantil

## Design Approach
**Reference-Based Approach**: Drawing inspiration from successful e-commerce platforms (Shopify, Etsy) and children's retail (Carter's, Gap Kids) with warm, trustworthy aesthetics that appeal to parents while showcasing products beautifully.

## Core Design Principles
1. **Parent-First Trust**: Clean, professional design that builds confidence in purchasing
2. **Product Showcase**: Photography-driven layouts with ample breathing room
3. **Effortless Navigation**: Intuitive category browsing and quick cart access
4. **WhatsApp-Centric**: Seamless transition from browsing to WhatsApp checkout

---

## Color Palette

### Light Mode
- **Primary Brand**: 330 85% 65% (soft rose pink - warm, inviting)
- **Secondary**: 340 75% 55% (deeper rose for CTAs)
- **Accent**: 25 95% 60% (coral for highlights - sparingly)
- **Background**: 0 0% 98% (warm off-white)
- **Surface**: 0 0% 100% (pure white for cards)
- **Text Primary**: 0 0% 15%
- **Text Secondary**: 0 0% 45%

### Dark Mode (Admin Panel)
- **Background**: 0 0% 10%
- **Surface**: 0 0% 15%
- **Primary**: 330 70% 55%
- **Text**: 0 0% 95%

---

## Typography

**Font Families** (via Google Fonts):
- **Display/Headings**: 'Poppins' - Modern, friendly, clean
- **Body/UI**: 'Inter' - Excellent readability, professional

**Scale**:
- Hero Heading: text-5xl md:text-6xl font-bold (Poppins)
- Section Headings: text-3xl md:text-4xl font-semibold (Poppins)
- Product Titles: text-lg font-medium (Poppins)
- Body Text: text-base (Inter)
- Small Text: text-sm (Inter)

---

## Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16
- Component padding: p-4, p-6, p-8
- Section spacing: py-12, py-16, py-20
- Grid gaps: gap-4, gap-6, gap-8

**Container Strategy**:
- Max width: max-w-7xl
- Padding: px-4 md:px-6 lg:px-8
- Product grids: grid-cols-2 md:grid-cols-3 lg:grid-cols-4

---

## Component Library

### Navigation
- **Sticky Header**: White background, subtle shadow on scroll
- **Logo**: Left-aligned, medium size
- **Main Nav**: Category links (Meninas, Meninos, Bebês, Acessórios)
- **Utility Nav**: Cart icon with badge, Admin login (icon)
- **Mobile**: Hamburger menu with slide-in drawer

### Hero Section
- **Layout**: Full-width banner with lifestyle image
- **Image**: Happy children/family in branded clothing (warm, natural light)
- **Overlay**: Subtle gradient for text contrast
- **Content**: Brand name, tagline, two CTAs (Ver Coleção + WhatsApp)
- **Height**: min-h-[500px] md:min-h-[600px]

### Product Cards
- **Image**: 1:1 aspect ratio, subtle hover zoom
- **Border**: Rounded corners (rounded-lg), white background
- **Shadow**: Soft shadow, deepens on hover
- **Content**: Product image, title, price (bold, primary color)
- **Action**: "Adicionar ao Carrinho" button (full-width, secondary color)

### Category Cards
- **Style**: Large clickable cards with icon/emoji + category name
- **Layout**: 2x2 grid on mobile, 4 columns on desktop
- **Visual**: Pastel background matching category (pink for girls, blue for boys, yellow for babies, purple for accessories)

### Shopping Cart (Sidebar)
- **Trigger**: Floating cart icon with item count badge
- **Panel**: Right-side slide-in drawer
- **Items**: Product thumbnail, name, size/color, quantity selector, remove button
- **Summary**: Subtotal, shipping notice
- **CTA**: "Finalizar no WhatsApp" (primary button, full-width)

### Admin Panel
- **Sidebar Navigation**: Dark theme, icons + labels
- **Sections**: Dashboard, Produtos, Categorias, Pedidos, Configurações
- **Tables**: Clean data tables with search, filters, pagination
- **Forms**: Card-based forms with clear labels, validation feedback
- **Actions**: Color-coded buttons (green for save, red for delete, blue for edit)

### WhatsApp Checkout Flow
- **Cart Review**: Modal showing final items before WhatsApp redirect
- **Form**: Name, address, payment method selection (radio buttons)
- **Preview**: Show formatted message that will be sent
- **Send Button**: Green WhatsApp-branded button with icon

---

## Images

1. **Hero Section**: Lifestyle photo - children/siblings wearing store clothing, outdoor setting, natural lighting, joyful expressions (1920x600px)
2. **Category Icons**: Use emoji (👧👦👶🎀) with soft circular backgrounds
3. **Product Photos**: White/neutral background, 800x800px minimum, show multiple angles
4. **About/Trust Section**: Photo of store owner or team (optional, builds trust)
5. **Placeholder**: Use subtle pattern or gradient when products lack images

---

## Animations

**Minimal and Purposeful**:
- Product card hover: subtle scale (scale-105) + shadow transition
- Cart open/close: slide-in animation (300ms ease-out)
- Button hover: gentle color transition
- Add to cart: brief success feedback (checkmark animation)
- NO scroll-triggered animations, NO complex page transitions

---

## Key UX Patterns

1. **Quick Add**: Add to cart directly from product grid (no modal)
2. **Persistent Cart**: Cart state preserved across sessions
3. **Category Filtering**: One-click category navigation from anywhere
4. **Mobile-First**: Touch-friendly buttons (min 44px height), swipeable galleries
5. **Trust Signals**: "Envio para todo Brasil" banner, WhatsApp CTA prominence
6. **Admin Efficiency**: Bulk actions, quick edit, image upload with preview

---

## Accessibility
- High contrast ratios (WCAG AA minimum)
- Focus states on all interactive elements
- Alt text for all product images
- Keyboard navigation for cart and forms
- Screen reader friendly labels

---

This design creates a warm, trustworthy e-commerce experience that positions Empório Baby Kids as a professional children's clothing brand while maintaining the familiar WhatsApp checkout flow that Brazilian customers expect.