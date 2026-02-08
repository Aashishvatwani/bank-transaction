# 🧪 AETHERIUM - Interactive Chemistry Learning Platform

**Aetherium** is a Next.js 16 web application that transforms chemistry education into an immersive, magical experience. It combines AI-powered tutoring with stunning visual design and interactive simulations.

![Aetherium Hero](public/hero-screenshot.png)

---

## ✨ Key Features

| Feature | Description |
|---------|-------------|
| **🐦‍🔥 Phoenix AI Tutor** | AI-powered chat interface (via Tambo) that explains chemistry concepts, balances equations, and guides users through experiments |
| **⚛️ Periodic Table** | Interactive 3D element explorer with detailed information |
| **💧 Molecule Builder** | 3D visualization tool to construct and explore molecular structures |
| **⚗️ Reaction Lab** | Virtual laboratory to mix chemicals and observe reactions safely |
| **🔋 Battery Simulator** | Educational tool showing how electrochemical cells work |
| **🧬 DNA & Proteins** | Explore biochemistry with 3D models of genetic structures |
| **⚖️ Equation Balancer** | AI-assisted chemical equation balancing tool |

---

## 🎨 Design Philosophy

- **Elemental Themes** - Switch between Fire 🔥, Water 💧, Earth 🌿, and Electric ⚡ visual themes
- **Magical Aesthetics** - Hogwarts-inspired spellbook navigation, magic wand cursor, and alchemical design elements
- **Smooth Animations** - Framer Motion powered transitions and micro-interactions
- **Dark Mode First** - Premium dark interface with vibrant accent colors

---

## 🛠️ Tech Stack

- **Framework:** Next.js 16.1.6 (App Router + Turbopack)
- **Styling:** CSS Modules + CSS Variables
- **Animation:** Framer Motion
- **3D Graphics:** Three.js / React Three Fiber
- **AI Integration:** Tambo AI SDK (@tambo-ai/react)
- **Language:** TypeScript

---

## 🚀 Getting Started

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/aetherium.git
    cd aetherium
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Set up environment variables:**
    Create a `.env` file in the root directory:
    ```bash
    NEXT_PUBLIC_TAMBO_API_KEY=your_api_key_here
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

5.  **Open your browser:**
    Navigate to [http://localhost:3000](http://localhost:3000) to explore the sanctuary of molecular magic! ✨

---

## 📁 Project Structure

```
src/
├── app/           # Next.js App Router pages
├── components/    # React components (Hero, ChatInterface, MagicalBook, etc.)
├── context/       # React Context (ViewContext)
├── lib/           # Shared utilities (elements, tamboComponents)
└── styles/        # Global styles
```

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.
