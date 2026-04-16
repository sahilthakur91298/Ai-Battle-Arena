import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import MessageBlock from './components/MessageBlock';
import MessageInput from './components/MessageInput';

// Mock responses for simulation
const MOCK_SOLUTIONS = [
  {
    solution_1: `Here is a straightforward approach using standard arrays:

\`\`\`javascript
function mergeNames(names1, names2) {
  return [...new Set([...names1, ...names2])];
}
\`\`\`

This method is concise and leverages the \`Set\` object to remove duplicates efficiently.`,
    solution_2: `You can solve this using object keys to maintain uniqueness:

\`\`\`javascript
function mergeNames(names1, names2) {
  const map = {};
  names1.forEach(n => map[n] = true);
  names2.forEach(n => map[n] = true);
  return Object.keys(map);
}
\`\`\`

This approach avoids creating an intermediate array before deduplication.`,
    judge: {
      solution_1_score: 9.5,
      solution_2_score: 6.5,
      solution_1_reasoning: "Excellent use of modern JavaScript features. Utilizing Sets for deduplication is the standard, most performant, and most readable approach for this problem.",
      solution_2_reasoning: "While functionally correct, using an object dictionary is an outdated approach in modern JS and technically converts all non-string values to strings due to object key constraints."
    }
  }
];

const App = () => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async (text) => {
    // 1. Immediately show the new message in the UI as loading
    const newMessage = {
      id: Date.now(),
      problem: text,
    };
    
    setMessages(prev => [...prev, newMessage]);
    setIsLoading(true);

    try {
      // 2. Fetch directly from backend since you added CORS
      const response = await axios.post('http://localhost:3000/ask', {
        input: text 
      });
      
      const payload = response.data;
      console.log("Backend Response:", payload);

      // Access the inner object based on your backend structure (which passes 'result')
      const backendData = payload.result || payload.data || {};

      // 3. Update the matching message with AI results
      setMessages(prev => prev.map(msg =>
        msg.id === newMessage.id ? { ...msg, ...backendData } : msg
      ));
    } catch (error) {
      console.error('Error fetching AI response:', error);
      
      // Extract error message from Axios response if backend provided it
      const errorMessage = error.response?.data?.message 
        || error.response?.data?.error 
        || error.message 
        || "An unknown error occurred while contacting the AI models.";

      // Update the specific message bubble with the error state
      setMessages(prev => prev.map(msg =>
        msg.id === newMessage.id ? { ...msg, error: errorMessage } : msg
      ));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-background text-on-surface flex min-h-screen overflow-hidden">

      {/* SideNavBar Component */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-slate-50/60 dark:bg-slate-950/60 backdrop-blur-xl flex flex-col py-8 px-4 space-y-2 z-40">
        <div className="mb-8 px-2">
          <h1 className="text-lg font-semibold text-slate-800 dark:text-white">Editorial AI</h1>
          <p className="font-inter text-xs font-medium text-slate-500 uppercase tracking-widest mt-1">Pro Plan</p>
        </div>
        <nav className="flex-1 space-y-1">
          <button className="w-full flex items-center px-3 py-2 text-sm font-medium text-slate-900 dark:text-white bg-slate-200/50 dark:bg-slate-800/50 rounded-md transition-all duration-300 ease-in-out">
            <span className="material-symbols-outlined mr-3 text-slate-600">add_box</span>
            New Workspace
          </button>
          <button className="w-full flex items-center px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-200/30 dark:hover:bg-slate-800/30 rounded-md transition-all duration-300 ease-in-out">
            <span className="material-symbols-outlined mr-3">folder_open</span>
            All Projects
          </button>
          <button className="w-full flex items-center px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-200/30 dark:hover:bg-slate-800/30 rounded-md transition-all duration-300 ease-in-out">
            <span className="material-symbols-outlined mr-3">groups</span>
            Team Feed
          </button>
          <button className="w-full flex items-center px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-200/30 dark:hover:bg-slate-800/30 rounded-md transition-all duration-300 ease-in-out">
            <span className="material-symbols-outlined mr-3">delete</span>
            Trash
          </button>
        </nav>
        <div className="pt-4 mt-auto border-t border-slate-200/20">
          <button className="w-full flex items-center px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-200/30 dark:hover:bg-slate-800/30 rounded-md transition-all duration-300 ease-in-out">
            <span className="material-symbols-outlined mr-3">help_outline</span>
            Help
          </button>
          <button className="w-full flex items-center px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-200/30 dark:hover:bg-slate-800/30 rounded-md transition-all duration-300 ease-in-out">
            <span className="material-symbols-outlined mr-3">security</span>
            Privacy
          </button>
          <div className="mt-6 px-3 py-4 bg-primary-container/30 rounded-xl">
            <p className="text-xs font-semibold text-on-primary-container mb-2">Workspace Usage</p>
            <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
              <div className="h-full bg-primary w-3/4"></div>
            </div>
            <button className="mt-3 text-xs font-bold text-primary hover:underline">Upgrade Workspace</button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 ml-64 flex flex-col relative h-screen">

        {/* TopAppBar Component */}
        <header className="fixed top-0 right-0 left-64 z-30 flex justify-between items-center px-12 h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/20 dark:border-slate-800/20 shadow-[0_8px_30px_rgb(42,52,57,0.04)]">
          <div className="flex items-center space-x-8">
            <span className="text-xl font-bold tracking-tighter text-slate-800 dark:text-slate-100 font-manrope">Ethereal Workspace</span>
            <nav className="hidden md:flex space-x-6 items-center">
              <a className="font-manrope tracking-tight font-semibold text-sm text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors duration-300" href="#">Drafts</a>
              <a className="font-manrope tracking-tight font-semibold text-sm text-slate-900 dark:text-white border-b-2 border-slate-800 dark:border-slate-200 pb-1" href="#">History</a>
              <a className="font-manrope tracking-tight font-semibold text-sm text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors duration-300" href="#">Library</a>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 rounded-full transition-colors">
              <span className="material-symbols-outlined">settings</span>
            </button>
            <button className="flex items-center space-x-2 p-1 pl-3 pr-2 bg-surface-container-low rounded-full hover:bg-surface-container transition-colors">
              <span className="text-xs font-medium text-on-surface-variant">John Doe</span>
              <span className="material-symbols-outlined text-slate-700 dark:text-slate-300">account_circle</span>
            </button>
          </div>
        </header>

        {/* Chat History (The Canvas) */}
        <section className="flex-1 overflow-y-auto pt-24 pb-48 px-12 custom-scrollbar">
          <div className="max-w-6xl mx-auto space-y-16 flex flex-col">
            {messages.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center py-32 px-4 text-center">
                <h2 className="text-3xl font-manrope font-semibold tracking-tight text-primary mb-4">Start the Arena</h2>
                <p className="text-on-surface-variant max-w-md mx-auto leading-relaxed text-[17px]">
                  Ask a question to trigger a parallel generation from two models. The judge will analyze both answers side-by-side.
                </p>
              </div>
            ) : (
              messages.map((msg) => (
                <MessageBlock key={msg.id} message={msg} />
              ))
            )}

            {isLoading && (
              <div className="max-w-7xl px-4 md:px-12 py-8 w-full flex items-center gap-4 animate-pulse ml-24">
                <div className="w-8 h-8 rounded-full bg-surface-container-low shrink-0"></div>
                <div className="h-4 bg-surface-container-low rounded w-64"></div>
              </div>
            )}

            <div ref={bottomRef} className="h-10" />
          </div>
        </section>

        {/* Fixed Command Bar (Input Area) */}
        <MessageInput onSend={handleSend} isLoading={isLoading} />

        {/* Visual Polish: Content Overlay for Depth */}
        <div className="fixed top-16 right-0 w-24 h-full pointer-events-none bg-gradient-to-l from-background to-transparent z-10"></div>
        <div className="fixed top-16 left-64 w-24 h-full pointer-events-none bg-gradient-to-r from-background to-transparent z-10"></div>
      </main>
    </div>
  );
};

export default App;