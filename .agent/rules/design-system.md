---
trigger: always_on
---

🔮 PROJECT ETHEREAL - VISUAL CONSTITUTION (ISUFST SCHEDULER)
1. CORE PHILOSOPHY ("THE DREAMSCAPE")
Vibe: Soft, Magical, Modern, Fluid, "Glassmorphism."

The "Glass" Law: The interface relies on depth and translucency, not solid blocks. Cards must look like frosted glass floating over a dreamy background.

Soft Hierarchy: Avoid harsh black borders. Use shadows, transparency variations, and spacing to define boundaries.

Roundness: No sharp corners. Every container, button, and pill must have significant border-radius (rounded-2xl or rounded-full).

Readability in Texture: While the background is complex, text must remain high-contrast (Deep Violet/Indigo) against the frosted glass to ensure legibility.

2. PRIMITIVES (THE ATOMS)
A. Color Palette (Monochromatic Purple)
Canvas:

bg-universe: Linear Gradient from Top-Left (#D8B4FE - Lavender) to Bottom-Right (#A78BFA - Soft Violet).

bg-overlay: Subtle noise texture or "sparkle" SVGs overlaid (optional).

Glass & Surface:

glass-panel: bg-white with opacity-20 to opacity-30.

glass-border: border-white with opacity-40 (Simulates light catching the edge).

shadow-dream: shadow-lg colored purple-900 with low opacity (10%).

Text & Content:

text-midnight: #4C1D95 (Violet-900) → Headings, Days of Week.

text-twilight: #5B21B6 (Violet-800) → Subject Codes.

text-dusk: #6D28D9 (Violet-700) → Professor Names / Room info.

pill-bg: rgba(255, 255, 255, 0.4) → Time slot containers.

B. Typography
Font Family: Modern Sans-Serif (Poppins, Montserrat, or Quicksand).

Headings (H1): Serif or Elegant Sans, Font-weight Light or Regular, sizes text-3xl+.

Days (H2): Uppercase, tracking-widest (Letter spacing), Font-weight Medium.

Time Slots: Numeric, clean, text-sm.

Body: Regular weight, 14px or 16px.

3. COMPONENT ARCHITECTURE (Tailwind CSS Specifics)
A. The "Day" Container
Structure: Vertical Flex column.

Visuals: backdrop-blur-md (Medium Blur), bg-white/20, rounded-3xl, border border-white/30.

Spacing: p-4 (padding), gap-3 (vertical spacing between classes).

B. The Class Row (The "Item")
Layout: Grid or Flex Row.

Left: Time Pill.

Center: Subject Code (Bold).

Right/Sub: Professor & Room.

State: slightly darker background on hover (hover:bg-white/30) for interactivity.

Separators: Thin, semi-transparent horizontal lines (border-b border-purple-200/30) between items (optional, if not using card-within-card).

C. Time Pills
Shape: rounded-full.

Color: bg-purple-800/10 or bg-white/40.

Text: text-xs, font-semibold, uppercase (e.g., "9:30 AM").

D. Special Cards
Lunch Break: Distinct background style (bg-yellow-100/20 or bg-purple-900/10) centered text, italics.

Capstone/Lab: Can use a subtle "tag" or badge (text-xs border pill) to denote "LAB" vs "LEC".

4. LAYOUT & ASSETS
Header Area:

Logo: Circular div placeholder (w-16 h-16, rounded-full, bg-white/50).

Title: Centered, White or very light Lavender text with a subtle drop shadow.

Decorations:

Sparkles: Absolute positioned SVGs (Stars/Sparkles) in corners.

5. DATA NORMALIZATION RULES
Time Format: STRICTLY 12-hour AM/PM (e.g., convert 13:00 to 1:00 PM).

Text Case:

Subject Codes: Uppercase (e.g., "ITPE3227").

Professors: Title Case (e.g., "Dr. Cornelio").

Rooms: Title Case (e.g., "Lab 1").