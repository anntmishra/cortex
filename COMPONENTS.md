# Cortex Component Library

## 🎨 Ready-to-Use Dark Mode Components

### 1. FaultyTerminal (WebGL Effect)

A Matrix-inspired digital rain effect perfect for hero sections and backgrounds.

```tsx
import FaultyTerminal from '@/components/FaultyTerminal';

// Subtle background
<div className="absolute inset-0 opacity-5">
  <FaultyTerminal
    tint="#6366f1"
    mouseReact={true}
    brightness={1}
  />
</div>

// Hero effect
<div className="absolute inset-0 opacity-10">
  <FaultyTerminal
    scale={1.5}
    tint="#8b5cf6"
    mouseStrength={0.5}
    pageLoadAnimation={true}
  />
</div>
```

### 2. Glassmorphism Card

```tsx
<div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-8 hover:bg-white/10 hover:border-white/20 transition-all">
  <h3 className="text-white text-xl font-bold mb-3">Card Title</h3>
  <p className="text-gray-400">Card content goes here</p>
</div>
```

### 3. Gradient Text

```tsx
<h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
  Gradient Heading
</h1>
```

### 4. Gradient Button

```tsx
<button className="px-8 py-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white rounded-full font-semibold hover:shadow-2xl hover:shadow-indigo-500/50 hover:scale-105 transition-all duration-200">
  Click Me
</button>
```

### 5. Glow Icon

```tsx
import { Brain } from 'lucide-react';

<div className="relative">
  <Brain className="w-12 h-12 text-indigo-400" />
  <div className="absolute inset-0 bg-indigo-500 blur-xl opacity-40" />
</div>
```

### 6. Feature Card with Icon

```tsx
import { Telescope } from 'lucide-react';

<div className="group p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-white/20 hover:shadow-2xl hover:shadow-indigo-500/20 transition-all">
  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-500 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all shadow-lg">
    <Telescope className="w-7 h-7 text-white" />
  </div>
  <h3 className="text-xl font-bold text-white mb-3">Feature Title</h3>
  <p className="text-gray-400">Feature description</p>
</div>
```

### 7. Form Input (Dark)

```tsx
<div>
  <label className="block text-sm font-medium text-gray-300 mb-2">
    Email
  </label>
  <input
    type="email"
    className="block w-full px-4 py-3 border border-white/10 bg-white/5 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent placeholder-gray-500"
    placeholder="you@example.com"
  />
</div>
```

### 8. Social Login Button

```tsx
import { Chrome } from 'lucide-react';

<button className="w-full flex items-center justify-center px-4 py-3 border border-white/10 rounded-lg text-sm font-medium text-gray-300 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-colors">
  <Chrome className="w-5 h-5 mr-2" />
  Continue with Google
</button>
```

### 9. Animated Section Header

```tsx
import { motion } from 'framer-motion';

<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
  className="text-center mb-16"
>
  <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
    Section Title
  </h2>
  <p className="text-xl text-gray-400 max-w-2xl mx-auto">
    Section description
  </p>
</motion.div>
```

### 10. Floating Animation

```tsx
<div className="animate-float">
  <Brain className="w-16 h-16 text-white" />
</div>
```

### 11. Step Card

```tsx
<div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
  <div className="text-6xl font-bold text-indigo-500/20 mb-4">
    01
  </div>
  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center mb-6 shadow-lg">
    <Icon className="w-7 h-7 text-white" />
  </div>
  <h3 className="text-xl font-bold text-white mb-3">Step Title</h3>
  <p className="text-gray-400">Step description</p>
</div>
```

### 12. CTA Section

```tsx
<section className="py-20 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 relative overflow-hidden">
  <div className="container mx-auto max-w-4xl text-center relative z-10">
    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
      Call to Action
    </h2>
    <p className="text-xl text-white/90 mb-10">
      Supporting text
    </p>
    <button className="px-8 py-4 bg-white text-indigo-600 rounded-full font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all">
      Take Action
    </button>
  </div>
</section>
```

## 🎯 Color Utility Classes

### Backgrounds
- `bg-black` - Pure black
- `bg-white/5` - 5% white overlay
- `bg-white/10` - 10% white overlay
- `bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600` - Gradient

### Text Colors
- `text-white` - Primary text
- `text-gray-300` - Secondary text
- `text-gray-400` - Tertiary text
- `text-gray-500` - Muted text

### Borders
- `border-white/10` - Subtle border
- `border-white/20` - Visible border

### Effects
- `backdrop-blur-xl` - Strong blur
- `backdrop-blur-sm` - Subtle blur
- `shadow-2xl shadow-indigo-500/50` - Colored glow
- `hover:scale-105` - Subtle grow on hover
- `transition-all duration-200` - Smooth transitions

## 🌈 Gradient Combinations

```css
/* Indigo to Purple */
from-indigo-600 to-purple-600

/* Full spectrum */
from-indigo-400 via-purple-400 to-pink-400

/* Cyan to Blue */
from-cyan-500 via-blue-500 to-indigo-500

/* Emerald to Teal */
from-emerald-500 via-teal-500 to-cyan-500

/* Orange to Pink */
from-orange-500 via-red-500 to-pink-500

/* Violet to Fuchsia */
from-violet-500 via-purple-500 to-fuchsia-500
```

## 📱 Responsive Patterns

```tsx
// Mobile first approach
<div className="text-2xl md:text-4xl lg:text-5xl">
  Responsive Text
</div>

// Grid
<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
  {/* Cards */}
</div>

// Flex
<div className="flex flex-col sm:flex-row items-center gap-4">
  {/* Buttons */}
</div>
```

## 🎭 Animation Patterns

```tsx
// Fade in up
<motion.div
  initial={{ opacity: 0, y: 60 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>
  Content
</motion.div>

// Stagger children
<motion.div
  initial="initial"
  animate="animate"
  variants={{
    animate: {
      transition: { staggerChildren: 0.1 }
    }
  }}
>
  {items.map((item, i) => (
    <motion.div
      key={i}
      variants={{
        initial: { opacity: 0, y: 40 },
        animate: { opacity: 1, y: 0 }
      }}
    >
      {item}
    </motion.div>
  ))}
</motion.div>
```

## 🎨 Icon Recommendations

### Unique Lucide Icons (Less Common)
- `Wand2` - Magic/AI features
- `Fingerprint` - Identity/Authentication
- `Telescope` - Discovery/Search
- `Orbit` - Connections/Network
- `Layers` - Stack/Organization
- `Puzzle` - Integration
- `Sparkles` - New/Featured
- `Zap` - Speed/Performance
- `Shield` - Security
- `Brain` - Intelligence/Memory

### Where to get more components:
- [shadcn/ui](https://ui.shadcn.com/) - Adapt to dark theme
- [Tailwind UI](https://tailwindui.com/) - Official components
- [Aceternity UI](https://ui.aceternity.com/) - Modern effects
- [Magic UI](https://magicui.design/) - Animated components

---

All components follow the dark mode aesthetic with glassmorphism, gradients, and smooth animations.
