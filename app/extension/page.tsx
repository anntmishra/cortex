'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Download, 
  Chrome, 
  Check, 
  ExternalLink, 
  Zap,
  Sparkles,
  Camera,
  Link2,
  FileText,
  Tag,
  ArrowLeft,
  Copy,
  CheckCircle2
} from 'lucide-react';

export default function ExtensionPage() {
  const router = useRouter();
  const [copied, setCopied] = useState(false);

  const extensionPath = '/chrome-extension';
  const installUrl = `chrome://extensions/`;

  const handleCopyPath = () => {
    navigator.clipboard.writeText(extensionPath);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Header */}
      <div className="border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => router.push('/dashboard')}
            className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <Chrome className="w-5 h-5 text-indigo-400" />
              <span className="text-sm font-medium">Chrome Extension</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 mb-6 shadow-lg shadow-indigo-500/30">
            <Chrome className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-indigo-400 to-purple-400 text-transparent bg-clip-text">
            Cortex Chrome Extension
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Capture knowledge from any website directly to your Cortex. Select text, scan articles, 
            take screenshots - all with a single click.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
            <div className="w-12 h-12 rounded-lg bg-indigo-500/10 flex items-center justify-center mb-4">
              <FileText className="w-6 h-6 text-indigo-400" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Smart Capture</h3>
            <p className="text-gray-400 text-sm">
              Select text, capture full pages, or save links with keyboard shortcuts. Content is automatically organized.
            </p>
          </div>

          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
            <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-lg font-semibold mb-2">AI-Powered</h3>
            <p className="text-gray-400 text-sm">
              Auto-summarize articles, extract key points, and generate relevant tags - all powered by AI.
            </p>
          </div>

          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
            <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center mb-4">
              <Camera className="w-6 h-6 text-green-400" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Screenshot & Visual</h3>
            <p className="text-gray-400 text-sm">
              Capture screenshots, save images, and preserve visual content alongside your notes.
            </p>
          </div>

          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
            <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-orange-400" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Instant Sync</h3>
            <p className="text-gray-400 text-sm">
              All captures sync instantly to your Cortex. Access from anywhere, always up to date.
            </p>
          </div>
        </div>

        {/* Installation Steps */}
        <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-2xl p-8 mb-16">
          <h2 className="text-2xl font-bold mb-6 flex items-center space-x-3">
            <Download className="w-6 h-6 text-indigo-400" />
            <span>Installation Guide</span>
          </h2>

          <div className="space-y-6">
            {/* Step 1 */}
            <div className="flex space-x-4">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-sm font-bold">
                  1
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">Open Chrome Extensions</h3>
                <p className="text-gray-400 mb-3">
                  Navigate to <code className="px-2 py-1 bg-zinc-900 rounded text-indigo-400">chrome://extensions/</code> in your Chrome browser
                </p>
                <a
                  href={installUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open Extensions Page</span>
                </a>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex space-x-4">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-sm font-bold">
                  2
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">Enable Developer Mode</h3>
                <p className="text-gray-400">
                  Toggle the <strong>"Developer mode"</strong> switch in the top-right corner of the extensions page.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex space-x-4">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-sm font-bold">
                  3
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">Load Extension</h3>
                <p className="text-gray-400 mb-3">
                  Click <strong>"Load unpacked"</strong> and select the extension folder:
                </p>
                <div className="flex items-center space-x-2 bg-zinc-900 rounded-lg p-3 border border-zinc-800">
                  <code className="flex-1 text-indigo-400 text-sm font-mono">
                    {extensionPath}
                  </code>
                  <button
                    onClick={handleCopyPath}
                    className="flex items-center space-x-1 px-3 py-1 bg-zinc-800 hover:bg-zinc-700 rounded text-sm transition-colors"
                  >
                    {copied ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-green-400" />
                        <span className="text-green-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex space-x-4">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                  <Check className="w-5 h-5" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">Start Capturing!</h3>
                <p className="text-gray-400 mb-3">
                  The Cortex extension icon will appear in your toolbar. Click it to sign in and start capturing content!
                </p>
                <div className="inline-flex items-center space-x-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-lg text-green-400 text-sm">
                  <Check className="w-4 h-4" />
                  <span>Extension Ready</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Keyboard Shortcuts */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-8 mb-16">
          <h2 className="text-2xl font-bold mb-6">Keyboard Shortcuts</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-lg">
              <span className="text-gray-400">Open Extension</span>
              <kbd className="px-3 py-1 bg-zinc-900 border border-zinc-700 rounded text-sm font-mono">
                ⌘⇧K
              </kbd>
            </div>
            <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-lg">
              <span className="text-gray-400">Quick Capture</span>
              <kbd className="px-3 py-1 bg-zinc-900 border border-zinc-700 rounded text-sm font-mono">
                ⌘⇧C
              </kbd>
            </div>
          </div>
        </div>

        {/* Features List */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-8">
          <h2 className="text-2xl font-bold mb-6">What You Can Capture</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { icon: FileText, label: 'Selected Text', desc: 'Highlight and capture any text' },
              { icon: FileText, label: 'Full Articles', desc: 'Smart content extraction' },
              { icon: Camera, label: 'Screenshots', desc: 'Visual content capture' },
              { icon: Link2, label: 'Links & References', desc: 'Quick bookmark saving' },
              { icon: Sparkles, label: 'AI Summaries', desc: 'Auto-generate summaries' },
              { icon: Tag, label: 'Auto Tags', desc: 'AI-powered tagging' },
            ].map((item, i) => (
              <div key={i} className="flex items-start space-x-3 p-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-4 h-4 text-indigo-400" />
                </div>
                <div>
                  <h4 className="font-medium">{item.label}</h4>
                  <p className="text-sm text-gray-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Documentation Link */}
        <div className="mt-12 text-center">
          <p className="text-gray-400 mb-4">
            Need help? Check out the complete documentation
          </p>
          <a
            href="/chrome-extension/README.md"
            target="_blank"
            className="inline-flex items-center space-x-2 text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            <FileText className="w-4 h-4" />
            <span>View Full Documentation</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
