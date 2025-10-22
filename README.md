# Cortex - Your Second Brain with Source Provenance

![Cortex Banner](https://img.shields.io/badge/Cortex-Your%20Second%20Brain-6366f1?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38bdf8?style=flat-square&logo=tailwind-css)

## 🧠 Overview

**Cortex** is an intelligent knowledge management system that helps you capture, organize, and discover connections between your saved content - all while maintaining complete source provenance. Never forget where your knowledge came from.

### The Problem
People save notes, articles, and snippets but quickly lose track of where the information originated, making it difficult to verify sources or understand the context of their knowledge.

### The Solution
Cortex provides:
- **Automatic Source Tracking**: Every saved snippet includes complete metadata about its origin
- **Semantic Search**: Find information by meaning, not just keywords
- **Knowledge Connections**: Discover hidden relationships between your saved content
- **Browser Extension**: One-click capture from any webpage
- **AI-Powered Analysis**: Ask questions like "How do these 3 snippets connect?"

## ✨ Features

### 🎯 Core Features
- **Intelligent Knowledge Capture**: Save snippets with automatic metadata extraction
- **Source Provenance**: Complete tracking of where information came from
- **Semantic Search**: AI-powered search by meaning
- **Knowledge Connections**: Discover relationships between ideas
- **Note Templates**: 9 professional templates for quick note creation ✨ NEW
- **Context Chat**: AI-powered chat with your knowledge base
- **Browser Extension**: Seamless capture while browsing
- **Vector Database**: Lightning-fast similarity search

### 🔐 Privacy & Security
- Privacy-focused architecture
- Local embeddings support (via Ollama)
- Data export capabilities
- Transparent data handling

## 🚀 Tech Stack

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React

### Backend (Planned)
- **Runtime**: Node.js
- **Vector Database**: Pinecone / Weaviate
- **Embeddings**: OpenAI / Ollama (local)
- **Authentication**: NextAuth.js / Clerk

### Browser Extension (Planned)
- Chrome/Firefox extension
- One-click content capture
- Automatic metadata extraction

## 📦 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/cortex.git
   cd cortex
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Project Structure

```
cortex/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── login/             # Login page
│   ├── signup/            # Signup page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── Header.tsx         # Navigation header
│   └── Footer.tsx         # Footer
├── lib/                   # Utility functions
│   └── utils.ts           # Helper utilities
├── public/                # Static assets
├── tailwind.config.ts     # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
└── package.json           # Dependencies
```

## 🛠️ Development Roadmap

### Phase 1: Foundation ✅ COMPLETED
- [x] Landing page with features showcase
- [x] Authentication UI (Login/Signup)
- [x] Project structure setup
- [x] API route structure
- [x] **Full dark mode theme**
- [x] **FaultyTerminal WebGL effect component**
- [x] **Glassmorphism UI design**
- [x] **Advanced animations and interactions**
- [ ] Database schema design

### Phase 2: Core Functionality
- [ ] User authentication implementation
- [ ] Snippet creation and storage
- [ ] Basic search functionality
- [ ] Source metadata extraction
- [ ] User dashboard

### Phase 3: AI Features
- [ ] Vector database integration (Pinecone/Weaviate)
- [ ] OpenAI/Ollama embeddings
- [ ] Semantic search implementation
- [ ] Connection discovery algorithm
- [ ] "Explain connections" feature

### Phase 4: Browser Extension
- [ ] Chrome extension development
- [ ] Firefox extension support
- [ ] One-click capture functionality
- [ ] Automatic metadata extraction
- [ ] Extension-to-web-app sync

### Phase 5: Advanced Features
- [ ] Knowledge graph visualization
- [ ] Export/import functionality
- [ ] Collaborative features
- [ ] Mobile apps (iOS/Android)
- [ ] Advanced analytics

## 🔑 Environment Variables

Create a `.env.local` file in the root directory:

```env
# Database
DATABASE_URL="your_database_url"

# Authentication
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your_nextauth_secret"

# Vector Database (Pinecone)
PINECONE_API_KEY="your_pinecone_api_key"
PINECONE_ENVIRONMENT="your_pinecone_environment"

# OpenAI (for embeddings)
OPENAI_API_KEY="your_openai_api_key"

# Or Ollama (local embeddings)
OLLAMA_BASE_URL="http://localhost:11434"
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

## 🌟 Unique Edge

**Connection Discovery**: Cortex's standout feature is its ability to explain how different pieces of saved content connect. Ask questions like:
- "How do these 3 saved snippets relate to each other?"
- "What's the common theme across my recent saves?"
- "Show me connections between these topics"

Powered by local embeddings and semantic analysis, Cortex reveals hidden relationships in your knowledge base that you might never have discovered on your own.

## 📧 Contact

- Website: [cortex.app](https://cortex.app)
- Email: hello@cortex.app
- Twitter: [@CortexApp](https://twitter.com/CortexApp)

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the styling system
- Framer Motion for smooth animations
- The open-source community

---

Built with ❤️ by developers who believe in the power of connected knowledge.
