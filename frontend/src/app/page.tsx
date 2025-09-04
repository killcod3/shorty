'use client';

import { useState, useRef } from 'react';
import { LinkIcon, ClipboardIcon, CheckIcon, GlobeAltIcon, ShieldCheckIcon, BoltIcon } from '@heroicons/react/24/outline';
import ReCAPTCHA from 'react-google-recaptcha';
import Image from 'next/image';

export default function Home() {
  const [longUrl, setLongUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setShortUrl('');

    try {
      // Get reCAPTCHA token (for checkbox version)
      const recaptchaToken = recaptchaRef.current?.getValue();
      if (!recaptchaToken) {
        throw new Error('Please complete the reCAPTCHA verification');
      }

      // Use local API route instead of external backend
      const response = await fetch('/api/shorten', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          url: longUrl,
          recaptchaToken: recaptchaToken 
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to shorten URL');
      }

      const data = await response.json();
      setShortUrl(data.shortUrl);
      
      // Reset reCAPTCHA after successful submission
      recaptchaRef.current?.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      // Reset reCAPTCHA on error
      recaptchaRef.current?.reset();
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const isValidUrl = (string: string) => {
    try {
      new URL(string);
      return true;
    } catch {
      return false;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-200/80 bg-white/70 backdrop-blur-sm" role="banner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-xl" aria-hidden="true">
                <Image 
                  src="/logo.png" 
                  alt="Shorty Logo" 
                  width={40}
                  height={40}
                />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Shorty</h1>
                <p className="text-xs text-slate-500">Lightning-fast URL shortener</p>
              </div>
            </div>
            <a
              href="https://github.com/killcod3/shorty"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg transition-colors duration-200"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
              <span className="text-sm font-medium">Star on GitHub</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content - This will grow to fill available space */}
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full" role="main">
        {/* Hero Section */}
        <section className="text-center mb-12" aria-labelledby="hero-heading">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6" role="banner">
            <GlobeAltIcon className="h-4 w-4" aria-hidden="true" />
            <span>Powered by Cloudflare Edge Network</span>
          </div>
          
          <h2 id="hero-heading" className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
            Shorten URLs at
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Lightning Speed
            </span>
          </h2>
          
          <p className="text-lg sm:text-xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Create short, memorable links with global edge performance. 
            Built for speed, security, and reliability.
          </p>
        </section>

        {/* URL Shortener Form */}
        <section className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-slate-200/50 p-6 sm:p-8 mb-8" 
                 aria-labelledby="shortener-form-heading">
          <form onSubmit={handleSubmit} className="space-y-6" role="form" aria-label="URL shortening form">
            <div>
              <label htmlFor="url" className="block text-sm font-semibold text-slate-700 mb-3">
                <span id="shortener-form-heading" className="sr-only">URL Shortener Form:</span>
                Enter your long URL
              </label>
              <div className="relative">
                <LinkIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" aria-hidden="true" />
                <input
                  id="url"
                  name="url"
                  type="url"
                  required
                  aria-describedby="url-help url-error"
                  value={longUrl}
                  onChange={(e) => setLongUrl(e.target.value)}
                  placeholder="https://example.com/very-long-url-that-needs-shortening"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm sm:text-base"
                />
              </div>
              {longUrl && !isValidUrl(longUrl) && (
                <p className="mt-2 text-sm text-red-600">Please enter a valid URL</p>
              )}
            </div>

            {/* reCAPTCHA */}
            <div className="flex justify-center py-2">
              <ReCAPTCHA
                ref={recaptchaRef}
                sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ''}
                theme="light"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading || !longUrl.trim() || !isValidUrl(longUrl)}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-slate-400 disabled:to-slate-500 disabled:cursor-not-allowed text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 text-base sm:text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              {isLoading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Creating short URL...</span>
                </div>
              ) : (
                'Shorten URL'
              )}
            </button>
          </form>

          {/* Error Display */}
          {error && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-xl">
              <p className="text-red-800 text-sm">{error}</p>
            </div>
          )}

          {/* Success Display */}
          {shortUrl && (
            <div className="mt-8 p-6 bg-green-50 border border-green-200 rounded-xl">
              <h3 className="text-green-800 font-semibold mb-3">Your shortened URL is ready!</h3>
              <div className="flex items-center space-x-3 p-3 bg-white rounded-lg border">
                <input
                  type="text"
                  value={shortUrl}
                  readOnly
                  className="flex-1 bg-transparent text-slate-900 text-sm sm:text-base focus:outline-none"
                />
                <button
                  onClick={copyToClipboard}
                  className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors duration-200"
                >
                  {copied ? (
                    <>
                      <CheckIcon className="h-4 w-4" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <ClipboardIcon className="h-4 w-4" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-slate-200/50">
            <div className="p-3 bg-blue-100 rounded-lg w-fit mb-4">
              <BoltIcon className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Lightning Fast</h3>
            <p className="text-slate-600 text-sm">Redirects happen in milliseconds thanks to Cloudflare&apos;s global edge network.</p>
          </div>
          
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-slate-200/50">
            <div className="p-3 bg-green-100 rounded-lg w-fit mb-4">
              <ShieldCheckIcon className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Secure & Protected</h3>
            <p className="text-slate-600 text-sm">reCAPTCHA protection and URL validation ensure safe and reliable service.</p>
          </div>
          
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-slate-200/50">
            <div className="p-3 bg-purple-100 rounded-lg w-fit mb-4">
              <GlobeAltIcon className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Global Performance</h3>
            <p className="text-slate-600 text-sm">Distributed across 200+ locations worldwide for optimal performance.</p>
          </div>
        </div>
      </main>

      {/* Footer - Now positioned properly at bottom */}
      <footer className="border-t border-slate-200/80 bg-white/70 backdrop-blur-sm mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            {/* Left: View Source */}
            <div className="flex items-center order-2 sm:order-1">
              <a
                href="https://github.com/killcod3/shorty"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 transition-colors duration-200"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-medium">View Source</span>
              </a>
            </div>

            {/* Center: Made with heart by Jawad */}
            <div className="text-slate-500 text-sm order-1 sm:order-2">
              Made with ❤️ by{' '}
              <a
                href="https://github.com/killcod3"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Jawad
              </a>
            </div>

            {/* Right: Powered by Next.js */}
            <div className="text-slate-500 text-sm order-3">
              Powered by{' '}
              <a
                href="https://nextjs.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Next.js
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
