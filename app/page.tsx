'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import {
  Brain,
  Sparkles,
  Link2,
  Search,
  Archive,
  Zap,
  Shield,
  Network,
  Chrome,
  Database,
  ArrowRight,
  CheckCircle2,
  Fingerprint,
  Layers,
  Orbit,
  Puzzle,
  Telescope,
  Wand2,
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AnimatedShinyText from '@/components/magicui/animated-shiny-text';
import ShimmerButton from '@/components/magicui/shimmer-button';
import BlurFade from '@/components/magicui/blur-fade';
import NumberTicker from '@/components/magicui/number-ticker';
import { AnimatedBeamDemo } from '@/components/magicui/animated-beam-demo';
import { RainbowButton } from '@/components/magicui/rainbow-button';
import { Meteors } from '@/components/magicui/meteors';
import { MorphingText } from '@/components/magicui/morphing-text';
import LoadingScreen from '@/components/LoadingScreen';

const FaultyTerminal = dynamic(() => import('@/components/FaultyTerminal'), {
  ssr: false,
});

export default function Home() {
  const [showLoading, setShowLoading] = useState(true);
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const features = [
    {
      icon: Wand2,
      title: 'Intelligent Knowledge Capture',
      description:
        'Save snippets, articles, and notes with automatic metadata extraction. Your knowledge, perfectly organized.',
      color: 'from-indigo-500 via-purple-500 to-pink-500',
    },
    {
      icon: Fingerprint,
      title: 'Source Provenance',
      description:
        'Never forget where information came from. Every saved item includes complete source tracking and attribution.',
      color: 'from-purple-500 via-fuchsia-500 to-pink-500',
    },
    {
      icon: Telescope,
      title: 'Semantic Search',
      description:
        'Find what you need with AI-powered semantic search. Search by meaning, not just keywords.',
      color: 'from-cyan-500 via-blue-500 to-indigo-500',
    },
    {
      icon: Orbit,
      title: 'Knowledge Connections',
      description:
        'Discover hidden relationships between your saved content. See how ideas connect and evolve.',
      color: 'from-emerald-500 via-teal-500 to-cyan-500',
    },
    {
      icon: Layers,
      title: 'Browser Extension',
      description:
        'Capture knowledge seamlessly while browsing. One-click save from any webpage.',
      color: 'from-orange-500 via-red-500 to-pink-500',
    },
    {
      icon: Puzzle,
      title: 'Vector Database',
      description:
        'Powered by advanced vector embeddings for lightning-fast similarity search and discovery.',
      color: 'from-violet-500 via-purple-500 to-fuchsia-500',
    },
  ];

  const howItWorks = [
    {
      step: '01',
      title: 'Capture',
      description: 'Save snippets from anywhere using our browser extension or web app.',
      icon: Archive,
    },
    {
      step: '02',
      title: 'Enrich',
      description: 'AI automatically tags, categorizes, and extracts metadata from your content.',
      icon: Sparkles,
    },
    {
      step: '03',
      title: 'Connect',
      description: 'Discover relationships between ideas with semantic analysis and knowledge graphs.',
      icon: Network,
    },
    {
      step: '04',
      title: 'Retrieve',
      description: 'Find exactly what you need with powerful semantic search and filtering.',
      icon: Zap,
    },
  ];

  const benefits = [
    'Never lose track of your sources',
    'Understand how ideas connect',
    'Search by meaning, not keywords',
    'Privacy-focused and secure',
    'Works offline with local embeddings',
    'Export your data anytime',
  ];

  return (
    <>
      {showLoading && <LoadingScreen onComplete={() => setShowLoading(false)} />}
      
      <div className="min-h-screen bg-black">
        <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
        {/* FaultyTerminal Background */}
        <div className="absolute inset-0 opacity-10 overflow-hidden">
          <FaultyTerminal
            scale={1.5}
            gridMul={[2, 1]}
            digitSize={1.2}
            timeScale={0.5}
            pause={false}
            scanlineIntensity={0.5}
            glitchAmount={0.3}
            flickerAmount={0.5}
            noiseAmp={0.8}
            chromaticAberration={0}
            dither={0}
            curvature={0}
            tint="#6366f1"
            mouseReact={true}
            mouseStrength={0.3}
            pageLoadAnimation={true}
            brightness={1.2}
          />
        </div>
        
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-96 h-96 bg-indigo-600 rounded-full mix-blend-normal filter blur-3xl opacity-20 animate-blob" />
          <div className="absolute top-40 right-10 w-96 h-96 bg-purple-600 rounded-full mix-blend-normal filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
          <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-pink-600 rounded-full mix-blend-normal filter blur-3xl opacity-20 animate-blob animation-delay-4000" />
        </div>

        <div className="container mx-auto max-w-7xl relative z-10">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="text-center"
          >
            {/* Badge with AnimatedShinyText */}
            <motion.div variants={fadeInUp} className="inline-block mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full hover:bg-white/10 transition-all group">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                <AnimatedShinyText className="text-sm text-gray-300 group-hover:text-white transition-colors">
                  ✨ Powered by AI · Source Tracking · Vector Search
                </AnimatedShinyText>
                <ArrowRight className="w-3 h-3 text-gray-400 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>

            {/* Split Hero Text with Morphing */}
            <motion.div variants={fadeInUp} className="space-y-4 mb-8">
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight">
                <span className="block text-white mb-4">Think</span>
                <span className="block min-h-[1.2em]">
                  <MorphingText 
                    texts={["Better", "Faster", "Smarter", "Deeper", "Clearer"]}
                    className="inline-block bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
                  />
                </span>
              </h1>
            </motion.div>

            {/* Subheadline */}
            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed"
            >
              Your second brain that remembers everything.
              <br />
              <span className="text-gray-500">Never lose track of where knowledge came from.</span>
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
            >
              <Link href="/signup">
                <RainbowButton className="text-lg px-8 py-4">
                  <span className="flex items-center gap-2">
                    Get Unlimited Access
                    <ArrowRight className="w-5 h-5" />
                  </span>
                </RainbowButton>
              </Link>
              <Link href="#demo">
                <ShimmerButton
                  className="shadow-2xl"
                  background="rgba(0, 0, 0, 0.8)"
                  shimmerColor="#ffffff"
                >
                  <span className="whitespace-pre-wrap text-center text-sm font-medium leading-none tracking-tight text-white lg:text-lg flex items-center gap-2">
                    Watch Demo
                    <Sparkles className="w-5 h-5" />
                  </span>
                </ShimmerButton>
              </Link>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-500"
            >
              <div className="flex items-center gap-2">
                <div className="w-1 h-1 bg-emerald-400 rounded-full" />
                <span>No credit card</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1 h-1 bg-emerald-400 rounded-full" />
                <span>Free forever</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1 h-1 bg-indigo-400 rounded-full" />
                <span>End-to-end encrypted</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Bento Grid */}
      <section id="features" className="py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-black">
        {/* Elegant gradient mesh background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Smooth top fade from hero */}
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black to-transparent z-10" />
          
          {/* Subtle gradient base */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/10 via-black to-purple-950/5" />
          
          {/* Animated ambient orbs */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-indigo-500/8 rounded-full blur-3xl"
            animate={{
              y: [0, 40, 0],
              x: [0, 20, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-500/6 rounded-full blur-3xl"
            animate={{
              y: [0, -30, 0],
              scale: [1, 1.08, 1],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          />
          
          {/* Smooth bottom fade */}
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent z-10" />
        </div>
        
        <div className="container mx-auto max-w-7xl relative z-10">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span className="text-sm text-indigo-300 font-medium">Features</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Everything you need
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
              Powerful tools to capture, organize, and recall knowledge
            </p>
          </motion.div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4 lg:gap-6">
            {/* Large Feature - AI-Powered Notes */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="group relative md:col-span-6 lg:col-span-8 row-span-2 p-8 lg:p-12 bg-gradient-to-br from-indigo-950/50 via-purple-950/30 to-black backdrop-blur-xl rounded-3xl border border-indigo-500/20 hover:border-indigo-400/40 transition-all duration-500 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-white/10 transition-all">
                  <Wand2 className="w-7 h-7 text-indigo-400" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-4">
                  AI-Powered Notes
                </h3>
                <p className="text-gray-300 text-lg leading-relaxed mb-6 max-w-lg">
                  Let AI help you organize, summarize, and connect your thoughts. Smart suggestions as you write.
                </p>
                <div className="flex flex-wrap gap-3">
                  <span className="px-3 py-1 bg-white/10 backdrop-blur-sm border border-white/10 rounded-full text-sm text-gray-300">
                    Auto-tagging
                  </span>
                  <span className="px-3 py-1 bg-white/10 backdrop-blur-sm border border-white/10 rounded-full text-sm text-gray-300">
                    Smart summaries
                  </span>
                  <span className="px-3 py-1 bg-white/10 backdrop-blur-sm border border-white/10 rounded-full text-sm text-gray-300">
                    Connections
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Medium Feature - Source Tracking */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="group md:col-span-3 lg:col-span-4 p-8 bg-white/[0.02] backdrop-blur-xl rounded-3xl border border-white/10 hover:border-white/20 hover:bg-white/[0.04] transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-5 group-hover:bg-white/10 transition-all">
                <Fingerprint className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Source Tracking
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Every note remembers where it came from. Never lose attribution again.
              </p>
            </motion.div>

            {/* Medium Feature - Vector Search */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="group md:col-span-3 lg:col-span-4 p-8 bg-white/[0.02] backdrop-blur-xl rounded-3xl border border-white/10 hover:border-white/20 hover:bg-white/[0.04] transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-5 group-hover:bg-white/10 transition-all">
                <Telescope className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Vector Search
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Find notes by meaning, not just keywords. Semantic search that understands context.
              </p>
            </motion.div>

            {/* Small Feature - Browser Extension */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="group md:col-span-2 lg:col-span-3 p-6 bg-white/[0.02] backdrop-blur-xl rounded-3xl border border-white/10 hover:border-emerald-500/30 hover:bg-emerald-950/20 transition-all duration-300"
            >
              <Chrome className="w-8 h-8 text-emerald-400 mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-semibold text-white mb-2">
                Browser Extension
              </h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                Capture anywhere
              </p>
            </motion.div>

            {/* Small Feature - Offline First */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="group md:col-span-2 lg:col-span-3 p-6 bg-white/[0.02] backdrop-blur-xl rounded-3xl border border-white/10 hover:border-indigo-500/30 hover:bg-indigo-950/20 transition-all duration-300"
            >
              <Database className="w-8 h-8 text-indigo-400 mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-semibold text-white mb-2">
                Offline First
              </h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                Works anywhere
              </p>
            </motion.div>

            {/* Small Feature - Network Graph */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="group md:col-span-2 lg:col-span-3 p-6 bg-white/[0.02] backdrop-blur-xl rounded-3xl border border-white/10 hover:border-purple-500/30 hover:bg-purple-950/20 transition-all duration-300"
            >
              <Orbit className="w-8 h-8 text-purple-400 mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-semibold text-white mb-2">
                Network Graph
              </h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                Visualize connections
              </p>
            </motion.div>

            {/* Small Feature - E2E Encryption */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="group md:col-span-2 lg:col-span-3 p-6 bg-white/[0.02] backdrop-blur-xl rounded-3xl border border-white/10 hover:border-cyan-500/30 hover:bg-cyan-950/20 transition-all duration-300"
            >
              <Shield className="w-8 h-8 text-cyan-400 mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-semibold text-white mb-2">
                Private & Secure
              </h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                E2E encrypted
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section id="demo" className="py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-black">
        {/* Elegant gradient mesh background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Smooth gradient base */}
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-950/8 via-black to-indigo-950/8" />
          
          {/* Animated ambient orbs */}
          <motion.div
            className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-purple-500/6 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.6, 0.8, 0.6],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute bottom-1/4 left-1/4 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.1, 1],
              y: [0, 30, 0],
            }}
            transition={{
              duration: 17,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
          />
          
          {/* Smooth fade transitions */}
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black to-transparent z-10" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent z-10" />
        </div>

        <div className="container mx-auto max-w-7xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full mb-6">
              <Brain className="w-4 h-4 text-purple-400" />
              <span className="text-sm text-purple-300 font-medium">Experience the power</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Your knowledge,
              <br />
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                interconnected
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Watch how Cortex automatically links your ideas, tracks sources, and builds your second brain in real-time
            </p>
          </motion.div>

          {/* Demo Cards Grid */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {/* Left Card - Network Visualization */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="group relative p-8 bg-white/[0.02] backdrop-blur-xl rounded-3xl border border-white/10 hover:border-indigo-500/30 transition-all duration-500 overflow-hidden"
            >
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-all">
                    <Network className="w-6 h-6 text-indigo-400" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">Connected thinking</h3>
                    <p className="text-sm text-gray-400">Backlink your notes automatically</p>
                  </div>
                </div>
                
                {/* Animated Beam Network Visualization */}
                <AnimatedBeamDemo />

                <p className="mt-4 text-gray-400 text-sm">
                  Every note becomes part of a living network of knowledge
                </p>
              </div>
            </motion.div>

            {/* Right Card - Source Tracking */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="group relative p-8 bg-white/[0.02] backdrop-blur-xl rounded-3xl border border-white/10 hover:border-purple-500/30 transition-all duration-500 overflow-hidden"
            >
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-all">
                    <Fingerprint className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">Source memory</h3>
                    <p className="text-sm text-gray-400">Never lose attribution</p>
                  </div>
                </div>

                {/* Source Cards Animation */}
                <div className="space-y-3">
                  {[
                    { icon: Chrome, label: 'Article from Medium', time: '2m ago', color: 'cyan' },
                    { icon: Archive, label: 'Research Paper PDF', time: '1h ago', color: 'indigo' },
                    { icon: Link2, label: 'Twitter Thread', time: '3h ago', color: 'purple' },
                  ].map((source, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                      className="group/card p-4 bg-black/40 backdrop-blur-sm rounded-xl border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg bg-${source.color}-500/20 flex items-center justify-center group-hover/card:scale-110 transition-transform`}>
                          <source.icon className={`w-5 h-5 text-${source.color}-400`} />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-white">{source.label}</p>
                          <p className="text-xs text-gray-500">{source.time}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-gray-600 group-hover/card:text-white group-hover/card:translate-x-1 transition-all" />
                      </div>
                    </motion.div>
                  ))}
                </div>

                <p className="mt-4 text-gray-400 text-sm">
                  Automatic source tracking for everything you capture
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Social Proof / Testimonials */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 bg-black relative overflow-hidden">
        {/* Elegant gradient mesh background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Subtle gradient base */}
          <div className="absolute inset-0 bg-gradient-to-bl from-emerald-950/8 via-black to-teal-950/6" />
          
          {/* Animated ambient orbs */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-emerald-500/5 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.12, 1],
              rotate: [0, 90, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute top-1/4 right-1/3 w-[500px] h-[500px] bg-teal-500/4 rounded-full blur-3xl"
            animate={{
              y: [0, -25, 0],
              scale: [1, 1.08, 1],
            }}
            transition={{
              duration: 16,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          />
          
          {/* Smooth fade transitions */}
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black to-transparent z-10" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent z-10" />
        </div>
        
        <div className="container mx-auto max-w-7xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span className="text-sm text-emerald-300 font-medium">Trusted by thinkers</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Loved by knowledge workers
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Join thousands of researchers, writers, and creatives who've built their second brain with Cortex
            </p>
          </motion.div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: 'Sarah Chen',
                role: 'Research Scientist',
                avatar: 'SC',
                quote: 'Cortex transformed how I manage research. The source tracking is a game-changer for academic work.',
                color: 'from-cyan-500 to-blue-600',
              },
              {
                name: 'Marcus Rodriguez',
                role: 'Tech Writer',
                avatar: 'MR',
                quote: 'Finally, a notes app that understands how my brain works. The AI suggestions are incredibly helpful.',
                color: 'from-purple-500 to-pink-600',
              },
              {
                name: 'Emily Watson',
                role: 'Product Designer',
                avatar: 'EW',
                quote: 'The network graph visualization is stunning. I can actually see how my ideas connect.',
                color: 'from-emerald-500 to-teal-600',
              },
              {
                name: 'David Park',
                role: 'Entrepreneur',
                avatar: 'DP',
                quote: 'Vector search that actually works. Finding related notes has never been this intuitive.',
                color: 'from-indigo-500 to-purple-600',
              },
              {
                name: 'Lisa Thompson',
                role: 'PhD Candidate',
                avatar: 'LT',
                quote: 'The browser extension captures everything seamlessly. My literature review is now organized.',
                color: 'from-pink-500 to-rose-600',
              },
              {
                name: 'Alex Kumar',
                role: 'Content Creator',
                avatar: 'AK',
                quote: 'Privacy-first and offline capable. Cortex respects my data while keeping everything synced.',
                color: 'from-amber-500 to-orange-600',
              },
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group p-6 bg-white/[0.02] backdrop-blur-xl rounded-2xl border border-white/10 hover:border-white/20 hover:bg-white/[0.04] transition-all duration-300"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center font-semibold text-white border border-white/10 group-hover:bg-white/10 group-hover:scale-105 transition-all">
                    {testimonial.avatar}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-white">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, j) => (
                      <Sparkles key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-300 leading-relaxed text-sm">
                  "{testimonial.quote}"
                </p>
              </motion.div>
            ))}
          </div>

          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 p-8 bg-white/[0.02] backdrop-blur-xl rounded-3xl border border-white/10"
          >
            {[
              { value: 50, suffix: 'K+', label: 'Active Users', decimals: 0 },
              { value: 2, suffix: 'M+', label: 'Notes Created', decimals: 0 },
              { value: 99.9, suffix: '%', label: 'Uptime', decimals: 1 },
              { value: 4.9, suffix: '/5', label: 'User Rating', decimals: 1 },
            ].map((stat, i) => (
              <BlurFade key={i} delay={0.3 + i * 0.1} inView>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                    <NumberTicker value={stat.value} decimalPlaces={stat.decimals} />
                    <span>{stat.suffix}</span>
                  </div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              </BlurFade>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-black">
        {/* Elegant gradient mesh background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Subtle gradient base */}
          <div className="absolute inset-0 bg-gradient-to-tr from-violet-950/8 via-black to-indigo-950/8" />
          
          {/* Animated ambient orbs */}
          <motion.div
            className="absolute top-1/2 right-1/3 w-[700px] h-[700px] bg-indigo-500/6 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.12, 1],
              x: [0, 30, 0],
            }}
            transition={{
              duration: 17,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute bottom-1/3 left-1/4 w-[550px] h-[550px] bg-violet-500/5 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.1, 1],
              y: [0, -20, 0],
            }}
            transition={{
              duration: 19,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.8,
            }}
          />
          
          {/* Smooth fade transitions */}
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black to-transparent z-10" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent z-10" />
        </div>
        
        <div className="container mx-auto max-w-7xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
              How it works
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="relative"
              >
                <div className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-5">
                    <item.icon className="w-6 h-6 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 text-white relative overflow-hidden bg-black">
        {/* Elegant gradient mesh background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Subtle gradient base */}
          <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-950/8 via-black to-purple-950/8" />
          
          {/* Animated ambient orbs */}
          <motion.div
            className="absolute bottom-1/3 left-1/3 w-[800px] h-[800px] bg-purple-500/6 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, -45, 0],
            }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-fuchsia-500/5 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.12, 1],
              y: [0, 35, 0],
            }}
            transition={{
              duration: 19,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.2,
            }}
          />
          
          {/* Smooth fade transitions */}
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black to-transparent z-10" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent z-10" />
        </div>
        
        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-5xl md:text-6xl font-bold mb-8 text-white">
                Built for thinkers
              </h2>
              <p className="text-xl text-gray-400 mb-10 font-light leading-relaxed">
                Cortex is designed for researchers, writers, and knowledge workers who value their ideas and need to track sources.
              </p>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="flex items-center text-gray-300"
                  >
                    <CheckCircle2 className="w-5 h-5 text-indigo-400 mr-3 flex-shrink-0" />
                    {benefit}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="p-8 bg-white/[0.02] backdrop-blur-sm rounded-3xl border border-white/10">
                <div className="bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10 rounded-2xl p-8 border border-white/5">
                  <Brain className="w-14 h-14 text-indigo-400 mb-6" />
                  <h3 className="text-2xl font-bold mb-4 text-white">
                    Connection Discovery
                  </h3>
                  <p className="text-gray-300 text-lg leading-relaxed">
                    Ask Cortex: &quot;How do these snippets connect?&quot; and watch as AI reveals hidden relationships powered by semantic embeddings.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 px-4 sm:px-6 lg:px-8 bg-black relative overflow-hidden">
        {/* Elegant gradient mesh background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Subtle gradient base */}
          <div className="absolute inset-0 bg-gradient-to-tl from-pink-950/8 via-black to-rose-950/6" />
          
          {/* Animated ambient orbs */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-pink-500/5 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.08, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
          />
          <motion.div
            className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-rose-500/4 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.1, 1],
              x: [0, 25, 0],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
          />
          
          {/* Smooth fade transitions */}
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black to-transparent z-10" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent z-10" />
        </div>
        
        <div className="container mx-auto max-w-7xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-pink-500/10 border border-pink-500/20 rounded-full mb-6">
              <Zap className="w-4 h-4 text-pink-400" />
              <span className="text-sm text-pink-300 font-medium">Simple, transparent pricing</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Start thinking
              <br />
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                better today
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Choose the plan that fits your workflow. All plans include our core features.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Free Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="group relative p-8 bg-white/[0.02] backdrop-blur-xl rounded-3xl border border-white/10 hover:border-white/20 hover:bg-white/[0.04] transition-all duration-500"
            >
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">Starter</h3>
                <p className="text-gray-400 text-sm">Perfect for trying out Cortex</p>
              </div>
              
              <div className="mb-8">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold text-white">$0</span>
                  <span className="text-gray-400">/month</span>
                </div>
              </div>

              <Link
                href="/signup"
                className="block w-full text-center px-6 py-3 bg-white/5 border border-white/20 text-white rounded-full font-semibold hover:bg-white/10 transition-all duration-200 mb-8"
              >
                Start Free
              </Link>

              <ul className="space-y-3">
                {[
                  '100 notes per month',
                  'Basic search',
                  'Source tracking',
                  'Browser extension',
                  '1 GB storage',
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-300 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-gray-500 flex-shrink-0 mt-0.5" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Pro Plan - Highlighted */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="group relative p-8 bg-white/[0.04] backdrop-blur-xl rounded-3xl border-2 border-indigo-500/40 hover:border-indigo-400/60 transition-all duration-500 transform hover:scale-105"
            >
              {/* Popular Badge */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <div className="px-4 py-1.5 bg-indigo-500/90 rounded-full text-white text-sm font-semibold shadow-lg">
                  Most Popular
                </div>
              </div>

              <div className="relative z-10">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">Professional</h3>
                  <p className="text-gray-300 text-sm">For serious knowledge workers</p>
                </div>
                
                <div className="mb-8">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold text-white">$12</span>
                    <span className="text-gray-300">/month</span>
                  </div>
                  <p className="text-sm text-gray-400 mt-2">Billed annually at $120</p>
                </div>

                <Link href="/signup" className="block mb-8">
                  <RainbowButton className="w-full text-center px-6 py-3">
                    Start Pro Trial
                  </RainbowButton>
                </Link>

                <ul className="space-y-3">
                  {[
                    'Unlimited notes & snippets',
                    'AI-powered vector search',
                    'Complete source provenance',
                    'Network graph visualization',
                    'Offline mode',
                    '50 GB storage',
                    'Priority support',
                    'Advanced integrations',
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-200 text-sm">
                      <CheckCircle2 className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Team Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="group relative p-8 bg-white/[0.02] backdrop-blur-xl rounded-3xl border border-white/10 hover:border-white/20 hover:bg-white/[0.04] transition-all duration-500"
            >
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">Team</h3>
                <p className="text-gray-400 text-sm">For research teams</p>
              </div>
              
              <div className="mb-8">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold text-white">$30</span>
                  <span className="text-gray-400">/user</span>
                </div>
                <p className="text-sm text-gray-400 mt-2">Minimum 3 users</p>
              </div>

              <Link
                href="/contact"
                className="block w-full text-center px-6 py-3 bg-white/5 border border-white/20 text-white rounded-full font-semibold hover:bg-white/10 transition-all duration-200 mb-8"
              >
                Contact Sales
              </Link>

              <ul className="space-y-3">
                {[
                  'Everything in Pro',
                  'Shared workspaces',
                  'Team collaboration',
                  'Admin dashboard',
                  'SSO & SAML',
                  'Unlimited storage',
                  'Custom integrations',
                  'Dedicated support',
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-300 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-gray-500 flex-shrink-0 mt-0.5" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* FAQ or Trust Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-20 text-center"
          >
            <p className="text-gray-400 mb-6">All plans include:</p>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span>14-day money-back guarantee</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Cancel anytime</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-emerald-400" />
                <span>No credit card required for free plan</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section with Meteors */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-black">
        {/* Elegant gradient mesh background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Dramatic gradient base for finale */}
          <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/10 via-black to-black" />
          
          {/* Animated ambient orbs - final dramatic effect */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-indigo-500/8 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.8, 1, 0.8],
            }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute bottom-0 left-1/4 w-[700px] h-[700px] bg-purple-500/6 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.12, 1],
              y: [0, -40, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.7,
            }}
          />
          
          {/* Smooth top fade */}
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black to-transparent z-10" />
        </div>
        
        {/* Meteors Background */}
        <Meteors number={20} />
        
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-8">
              <span className="text-5xl md:text-7xl font-bold bg-gradient-to-b from-white to-gray-300/80 bg-clip-text text-transparent leading-tight">
                Start thinking better today
              </span>
            </div>
            <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-light">
              Join thousands building their second brain with complete source provenance
            </p>
            <Link href="/signup">
              <RainbowButton className="text-lg px-10 py-5">
                <span className="flex items-center gap-2 font-semibold">
                  Get Started Free
                  <ArrowRight className="w-5 h-5" />
                </span>
              </RainbowButton>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
      </div>
    </>
  );
}
