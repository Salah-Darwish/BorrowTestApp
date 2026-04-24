# Borrow Application - Front-End Developer Assessment

A premium, pixel-perfect React Native mobile application implementing a custom borrowing flow. This project was built as a senior-level technical assessment focusing on clean architecture, complex UI implementations, and excellent user experience.

---

## 🎯 Key Features & Technical Highlights

### 1. Complex Custom UI Components
Instead of relying on third-party UI libraries, the core interactive elements are custom-built to match high-fidelity designs:
- **Interactive Circular Slider**: Built from scratch using `react-native-svg` and `PanResponder`. Features complex polar-to-cartesian coordinate mapping, touch angle calculation, and seamless boundary snapping for a flawless user experience.
- **Animated Side Drawer**: A custom-built sliding navigation drawer using `react-native`'s `Animated` API and `Modal` for smooth, performant native animations without relying on heavy navigation libraries.

### 2. Clean Architecture & Modularity
The application follows a strictly modular structure. Large screens (like `HomeScreen.tsx`) are composed of highly cohesive, decoupled components:
- `BorrowCard`: Encapsulates the circular slider and borrowing logic.
- `GameCreditBanner`: A unified, responsive promotional card.
- `SideDrawer`: Reusable modal navigation pattern.

### 3. State Management & Persistence
- Implemented **Zustand** for lightweight, boilerplate-free global state management.
- Integrated `@react-native-async-storage/async-storage` with Zustand for secure, persistent authentication flows.

### 4. Theming System
- Centralized design tokens in `src/theme/index.ts`.
- Consistent use of `COLORS`, `SPACING`, and `TYPOGRAPHY` objects ensures a cohesive visual language and makes future dark-mode implementation trivial.

---

## 🛠 Tech Stack

- **Framework**: React Native (CLI) v0.85
- **Language**: TypeScript (Strict Mode)
- **State Management**: Zustand
- **Navigation**: React Navigation (Native Stack)
- **Icons**: Lucide React Native
- **Vector Graphics**: React Native SVG

---

## 📂 Project Structure

```text
src/
├── assets/          # Static assets (images, fonts)
├── components/      # Reusable, modular UI components
├── navigation/      # React Navigation configurations
├── screens/         # High-level screen components (Login, Home)
├── store/           # Zustand global state slices
├── theme/           # Global design tokens (colors, spacing, typography)
└── utils/           # Helper functions and validators
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (>= 22.11)
- React Native environment configured (Android Studio / Xcode)
- Yarn package manager

### Installation

1. **Clone the repository and install dependencies:**
```bash
yarn install
```

2. **Run on Android:**
```bash
yarn android
```

3. **Run on iOS:**
```bash
npx pod-install
yarn ios
```

---

## 🧪 Testing the Authentication Flow

The app features a mock authentication flow. To bypass the login screen:
- **Email**: `test@lenme.com`
- **Password**: `password123`

*(Note: Basic email validation is enforced via Regex before submission).*

---

## 💡 Design Decisions

1. **Vanilla React Native Styles**: TailwindCSS was avoided to demonstrate deep proficiency with React Native's native `StyleSheet` API and Flexbox layout engine.
2. **Absolute Shadow Rendering**: The Circular Slider thumb utilizes an absolute-positioned React Native `<View>` layered over the SVG to achieve a native drop-shadow (elevation), as SVGs struggle to render realistic box-shadows consistently across platforms.
3. **Optimized Renders**: State changes are localized to specific components (e.g., slider values) to prevent unnecessary re-renders of the entire Home Screen.
