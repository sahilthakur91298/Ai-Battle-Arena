import React, { useState } from 'react';

const MessageInput = ({ onSend, isLoading }) => {
  const [text, setText] = useState('');


  const handleSubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!text.trim() || isLoading) return;
    onSend(text.trim());
    setText('');

  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="absolute bottom-0 left-0 right-0 px-12 pb-10 bg-gradient-to-t from-background via-background/95 to-transparent pt-12 z-20">
      <div className="max-w-4xl mx-auto relative group">
        <div className="bg-surface-container-lowest rounded-xl shadow-[0_15px_40px_rgb(42,52,57,0.08)] transition-all duration-300 ease-in-out border border-outline-variant/10 focus-within:border-primary/40 focus-within:ring-0 overflow-hidden">
          <div className="flex items-end px-6 py-4">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isLoading}
              className="flex-1 bg-transparent border-none focus:ring-0 text-on-surface placeholder-on-surface-variant/40 font-body text-base resize-none custom-scrollbar outline-none min-h-[24px]"
              placeholder={isLoading ? "Waiting for AI..." : "Type a command or ask a question..."}
              rows="1"
            />
            <div className="flex items-center space-x-3 pb-1">
              <button className="p-2 text-on-surface-variant hover:text-primary transition-colors disabled:opacity-50" disabled={isLoading}>
                <span className="material-symbols-outlined">attach_file</span>
              </button>
              <button className="p-2 text-on-surface-variant hover:text-primary transition-colors disabled:opacity-50" disabled={isLoading}>
                <span className="material-symbols-outlined">mic</span>
              </button>
              <button
                onClick={handleSubmit}
                disabled={!text.trim() || isLoading}
                className="ml-2 bg-primary text-on-primary w-10 h-10 flex items-center justify-center rounded-lg hover:bg-primary-dim transition-all shadow-md disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-on-primary border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'wght' 700" }}>arrow_upward</span>
                )}
              </button>
            </div>
          </div>
          <div className="bg-surface-container-low/30 px-6 py-2 flex items-center justify-between border-t border-outline-variant/5">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1.5 px-2 py-1 bg-tertiary-container/20 rounded-md">
                <span className="w-1.5 h-1.5 bg-tertiary rounded-full"></span>
                <span className="text-[10px] font-bold text-tertiary uppercase tracking-tighter">Balanced Mode</span>
              </div>
              <span className="text-[10px] text-on-surface-variant font-medium">Shift + Enter for new line</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] text-on-surface-variant font-medium">Model: Editorial-X4</span>
              <span className="material-symbols-outlined text-xs">expand_more</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageInput;
