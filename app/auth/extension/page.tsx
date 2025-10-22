'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { 
  Chrome, 
  Check, 
  ArrowLeft,
  Loader2,
  AlertCircle
} from 'lucide-react';

export default function ExtensionAuthPage() {
  const router = useRouter();
  const supabase = createClientComponentClient();
  const [status, setStatus] = useState<'loading' | 'authenticated' | 'unauthenticated' | 'error'>('loading');
  const [error, setError] = useState<string>('');

  useEffect(() => {
    checkAuthAndSendToExtension();
  }, []);

  async function checkAuthAndSendToExtension() {
    try {
      // Check if user is authenticated
      const { data: { session }, error: authError } = await supabase.auth.getSession();

      if (authError) {
        setError('Failed to check authentication');
        setStatus('error');
        return;
      }

      if (!session) {
        // Not authenticated - redirect to login
        setStatus('unauthenticated');
        setTimeout(() => {
          router.push('/login?redirect=/auth/extension');
        }, 1500);
        return;
      }

      // User is authenticated
      setStatus('authenticated');

      // Get user profile
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', session.user.id)
        .single();

      // Try to send message to Chrome extension
      if (typeof window !== 'undefined') {
        try {
          // Send auth success message to extension
          window.postMessage({
            type: 'CORTEX_AUTH_SUCCESS',
            token: session.access_token,
            userId: session.user.id,
            userEmail: session.user.email,
            userName: profile?.full_name || session.user.email?.split('@')[0],
          }, '*');

          console.log('Auth message sent to extension');
          
          // Also send again after a delay to ensure extension catches it
          setTimeout(() => {
            window.postMessage({
              type: 'CORTEX_AUTH_SUCCESS',
              token: session.access_token,
              userId: session.user.id,
              userEmail: session.user.email,
              userName: profile?.full_name || session.user.email?.split('@')[0],
            }, '*');
          }, 500);
        } catch (err) {
          console.error('Error sending message to extension:', err);
        }
      }

      // Show success message
      setTimeout(() => {
        // Close the tab or redirect back
        if (window.opener) {
          window.close();
        } else {
          router.push('/dashboard');
        }
      }, 3000);

    } catch (err) {
      console.error('Auth check error:', err);
      setError('An unexpected error occurred');
      setStatus('error');
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex items-center justify-center p-6">
      <div className="max-w-md w-full">
        {/* Back to Dashboard */}
        <button
          onClick={() => router.push('/dashboard')}
          className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </button>

        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 text-center">
          {/* Logo */}
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 mb-6 shadow-lg shadow-indigo-500/30">
            <Chrome className="w-10 h-10 text-white" />
          </div>

          {/* Loading State */}
          {status === 'loading' && (
            <>
              <h1 className="text-2xl font-bold mb-3 bg-gradient-to-r from-indigo-400 to-purple-400 text-transparent bg-clip-text">
                Checking Authentication
              </h1>
              <p className="text-gray-400 mb-6">
                Verifying your account...
              </p>
              <div className="flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-indigo-400 animate-spin" />
              </div>
            </>
          )}

          {/* Authenticated State */}
          {status === 'authenticated' && (
            <>
              <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-green-400" />
              </div>
              <h1 className="text-2xl font-bold mb-3 text-white">
                Authentication Successful!
              </h1>
              <p className="text-gray-400 mb-4">
                Your Cortex extension is now connected to your account.
              </p>
              <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-lg p-4 mb-6">
                <p className="text-sm text-indigo-300">
                  You can now close this window and start capturing content from any website!
                </p>
              </div>
              <div className="flex items-center justify-center text-sm text-gray-500">
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Redirecting...
              </div>
            </>
          )}

          {/* Unauthenticated State */}
          {status === 'unauthenticated' && (
            <>
              <h1 className="text-2xl font-bold mb-3 text-white">
                Sign In Required
              </h1>
              <p className="text-gray-400 mb-6">
                You need to sign in to authorize the Cortex extension.
              </p>
              <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4 mb-6">
                <p className="text-sm text-yellow-300">
                  Redirecting to login page...
                </p>
              </div>
              <div className="flex items-center justify-center text-sm text-gray-500">
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Redirecting...
              </div>
            </>
          )}

          {/* Error State */}
          {status === 'error' && (
            <>
              <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-8 h-8 text-red-400" />
              </div>
              <h1 className="text-2xl font-bold mb-3 text-white">
                Authentication Failed
              </h1>
              <p className="text-gray-400 mb-6">
                {error || 'An error occurred while authenticating.'}
              </p>
              <button
                onClick={() => router.push('/login?redirect=/auth/extension')}
                className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-lg font-medium transition-all"
              >
                Try Again
              </button>
            </>
          )}

          {/* Instructions */}
          {status === 'authenticated' && (
            <div className="mt-8 pt-6 border-t border-zinc-800">
              <h3 className="text-sm font-semibold text-gray-400 mb-3">Next Steps:</h3>
              <ol className="text-left text-sm text-gray-500 space-y-2">
                <li className="flex items-start">
                  <span className="text-indigo-400 mr-2">1.</span>
                  <span>Click the Cortex extension icon in your browser toolbar</span>
                </li>
                <li className="flex items-start">
                  <span className="text-indigo-400 mr-2">2.</span>
                  <span>Start capturing content from any website</span>
                </li>
                <li className="flex items-start">
                  <span className="text-indigo-400 mr-2">3.</span>
                  <span>Use Cmd+Shift+C for quick capture</span>
                </li>
              </ol>
            </div>
          )}
        </div>

        {/* Help Text */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            Having trouble?{' '}
            <a href="/extension" className="text-indigo-400 hover:text-indigo-300 transition-colors">
              View installation guide
            </a>
          </p>
        </div>
      </div>

      {/* Script to handle extension communication */}
      <script dangerouslySetInnerHTML={{
        __html: `
          // Listen for messages from extension
          window.addEventListener('message', function(event) {
            if (event.data.type === 'CORTEX_EXTENSION_READY') {
              console.log('Extension is ready to receive auth');
            }
          });
        `
      }} />
    </div>
  );
}
