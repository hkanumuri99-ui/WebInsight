import React, { useState } from 'react';
import { analyzeWebsite } from './services/geminiService';
import SimpleMarkdown from './components/SimpleMarkdown';
import ScoreChart from './components/ScoreChart';
import { AnalysisState, AnalysisResult } from './types';
import { Search, Globe, Activity, Layout, ArrowRight, Loader2, Link as LinkIcon, AlertTriangle } from 'lucide-react';

const App: React.FC = () => {
  const [url, setUrl] = useState('');
  const [state, setState] = useState<AnalysisState>({
    status: 'idle',
    data: null,
    error: null,
  });

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    // Basic URL validation
    let validUrl = url;
    if (!/^https?:\/\//i.test(url)) {
      validUrl = `https://${url}`;
    }

    setState({ status: 'loading', data: null, error: null });

    try {
      const result = await analyzeWebsite(validUrl);
      setState({ status: 'success', data: result, error: null });
    } catch (err: any) {
      setState({
        status: 'error',
        data: null,
        error: err.message || 'Something went wrong. Please check the URL and try again.',
      });
    }
  };

  const ExampleCard = ({ title, url: exampleUrl }: { title: string, url: string }) => (
    <button 
      onClick={() => { setUrl(exampleUrl); }}
      className="text-left p-3 rounded-lg bg-slate-800/50 hover:bg-slate-700 border border-slate-700 transition-all text-xs text-slate-400 hover:text-white flex items-center gap-2"
    >
      <Globe size={14} /> {title}
    </button>
  );

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 selection:bg-blue-500/30">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Activity className="text-white" size={20} />
            </div>
            <span className="font-bold text-xl tracking-tight">WebInsight<span className="text-blue-500">AI</span></span>
          </div>
          <div className="flex gap-4">
             <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Documentation</a>
             <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Pricing</a>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-12">
        
        {/* Hero Section */}
        <div className="text-center mb-12 space-y-4">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight">
            Analyze any website <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              in seconds.
            </span>
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Get comprehensive insights, competitor comparison, and actionable UI/UX recommendations powered by Gemini AI.
          </p>
        </div>

        {/* Input Section */}
        <div className="max-w-2xl mx-auto mb-16">
          <form onSubmit={handleAnalyze} className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative flex items-center bg-slate-900 rounded-xl p-2 border border-slate-700 shadow-2xl">
              <Globe className="ml-4 text-slate-500" size={20} />
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Enter website URL (e.g., airbnb.com)"
                className="w-full bg-transparent border-none focus:ring-0 text-white placeholder-slate-500 px-4 py-3"
                disabled={state.status === 'loading'}
              />
              <button
                type="submit"
                disabled={state.status === 'loading'}
                className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {state.status === 'loading' ? (
                  <>
                    <Loader2 className="animate-spin" size={18} /> Analyzing
                  </>
                ) : (
                  <>
                    Analyze <ArrowRight size={18} />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Examples */}
          {state.status === 'idle' && (
            <div className="flex flex-wrap justify-center gap-3 mt-6">
              <span className="text-xs text-slate-500 self-center uppercase tracking-wider font-semibold mr-2">Try:</span>
              <ExampleCard title="Airbnb" url="airbnb.com" />
              <ExampleCard title="Stripe" url="stripe.com" />
              <ExampleCard title="Linear" url="linear.app" />
            </div>
          )}
        </div>

        {/* Error State */}
        {state.status === 'error' && (
          <div className="max-w-2xl mx-auto bg-red-500/10 border border-red-500/50 rounded-lg p-4 flex items-start gap-3 mb-12">
            <AlertTriangle className="text-red-500 shrink-0 mt-0.5" size={20} />
            <div>
              <h3 className="font-semibold text-red-500">Analysis Failed</h3>
              <p className="text-red-400/80 text-sm mt-1">{state.error}</p>
            </div>
          </div>
        )}

        {/* Loading State - Skeleton */}
        {state.status === 'loading' && (
           <div className="max-w-4xl mx-auto animate-pulse space-y-8">
             <div className="h-48 bg-slate-800 rounded-2xl w-full"></div>
             <div className="space-y-4">
               <div className="h-8 bg-slate-800 rounded w-1/3"></div>
               <div className="h-4 bg-slate-800 rounded w-full"></div>
               <div className="h-4 bg-slate-800 rounded w-full"></div>
             </div>
             <div className="h-64 bg-slate-800 rounded-xl w-full"></div>
           </div>
        )}

        {/* Results Section */}
        {state.status === 'success' && state.data && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-8">
            
            {/* Top Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Score Card */}
              <div className="md:col-span-1 bg-slate-800/50 border border-slate-700 rounded-2xl p-6 flex flex-col items-center justify-center backdrop-blur-sm">
                <h3 className="text-lg font-semibold text-slate-300 mb-4 flex items-center gap-2">
                  <Activity size={18} className="text-blue-500"/> Performance Score
                </h3>
                <ScoreChart score={state.data.score || 0} />
              </div>

              {/* Summary Card - We extract the summary from markdown if possible, but here we just show standard info */}
              <div className="md:col-span-2 bg-slate-800/50 border border-slate-700 rounded-2xl p-6 backdrop-blur-sm">
                 <h3 className="text-lg font-semibold text-slate-300 mb-4 flex items-center gap-2">
                  <Layout size={18} className="text-emerald-500"/> Analysis Overview
                </h3>
                <div className="prose prose-invert max-w-none text-slate-400">
                  <p>
                    We've successfully analyzed <strong>{url}</strong>. The report below includes a deep dive into user experience, competitive positioning, and specific recommendations to improve conversion and engagement.
                  </p>
                  <div className="flex items-center gap-2 mt-4 text-sm text-slate-500">
                    <Globe size={14} /> Source: Live Web Data via Google Search
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content Render */}
            <div className="bg-slate-800/30 border border-slate-700/50 rounded-3xl p-8 md:p-12 shadow-2xl">
              <SimpleMarkdown content={state.data.markdown} />
            </div>

            {/* Grounding / Citations */}
            {state.data.groundingChunks.length > 0 && (
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Sources & References</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {state.data.groundingChunks.map((chunk, idx) => (
                    chunk.web?.uri ? (
                      <a 
                        key={idx} 
                        href={chunk.web.uri} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center gap-3 p-3 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors border border-slate-700/50 group"
                      >
                        <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center group-hover:bg-blue-600 transition-colors shrink-0">
                          <LinkIcon size={14} className="text-slate-400 group-hover:text-white" />
                        </div>
                        <div className="overflow-hidden">
                          <p className="text-sm font-medium text-slate-200 truncate">{chunk.web.title || "Source Reference"}</p>
                          <p className="text-xs text-slate-500 truncate">{chunk.web.uri}</p>
                        </div>
                      </a>
                    ) : null
                  ))}
                </div>
              </div>
            )}

          </div>
        )}
      </main>

      <footer className="border-t border-slate-800 bg-slate-900 py-8 mt-12">
        <div className="max-w-5xl mx-auto px-4 text-center text-slate-600 text-sm">
          <p>&copy; {new Date().getFullYear()} WebInsight AI. Powered by Google Gemini.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;