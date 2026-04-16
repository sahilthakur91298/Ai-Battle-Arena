import React from 'react';
import ReactMarkdown from 'react-markdown';
import JudgeCard from './JudgeCard';

const MessageBlock = ({ message }) => {
    return (
        <div className="space-y-10 mb-16">

            {/* User Prompt (The Problem) */}
            <div className="flex justify-end ml-24">
                <div className="bg-surface-container-low px-8 py-6 rounded-2xl max-w-2xl shadow-sm">
                    <h3 className="font-manrope font-bold text-lg text-on-surface mb-3">User</h3>
                    <p className="font-inter text-on-surface-variant leading-relaxed">
                        {message.problem}
                    </p>
                </div>
            </div>

            {/* Error Message Display */}
            {message.error && (
                <div className="flex justify-center my-6 ml-0 md:ml-12">
                    <div className="bg-error-container/20 border-l-4 border-error px-6 py-4 rounded-r-lg max-w-3xl w-full">
                        <div className="flex items-center space-x-3 mb-2">
                            <span className="material-symbols-outlined text-error">warning</span>
                            <h3 className="font-manrope font-bold text-error">Generation Failed</h3>
                        </div>
                        <p className="font-inter text-sm text-on-surface-variant font-mono">
                            {message.error}
                        </p>
                    </div>
                </div>
            )}

            {/* AI Solutions Container */}
            {message.solution_1 && message.solution_2 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch ml-0 md:ml-12">

                    {/* Solution 1 */}
                    <div className="bg-surface-container-lowest p-8 rounded-xl shadow-[0_8px_30px_rgb(42,52,57,0.04)] flex flex-col">
                        <div className="flex items-center space-x-2 mb-6">
                            <span className="material-symbols-outlined text-primary">auto_awesome</span>
                            <h4 className="font-manrope font-semibold text-sm uppercase tracking-wider text-on-surface-variant">Editorial Model A</h4>
                        </div>
                        <div className="prose prose-sm md:prose-base max-w-none font-inter text-on-surface-variant leading-relaxed pl-6 space-y-4">
                            <ReactMarkdown>{message.solution_1}</ReactMarkdown>
                        </div>
                    </div>

                    {/* Solution 2 */}
                    <div className="bg-surface-container-lowest p-8 rounded-xl shadow-[0_8px_30px_rgb(42,52,57,0.04)] flex flex-col">
                        <div className="flex items-center space-x-2 mb-6">
                            <span className="material-symbols-outlined text-tertiary">model_training</span>
                            <h4 className="font-manrope font-semibold text-sm uppercase tracking-wider text-on-surface-variant">Linguistic Model B</h4>
                        </div>
                        <div className="prose prose-sm md:prose-base max-w-none font-inter text-on-surface-variant leading-relaxed pl-6 space-y-4">
                            <ReactMarkdown>{message.solution_2}</ReactMarkdown>
                        </div>
                    </div>
                </div>
            )}

            {/* Judge Evaluation */}
            {message.judge && (
                <div className="ml-0 md:ml-12">
                    <JudgeCard judge={message.judge} />
                </div>
            )}
        </div>
    );
};

export default MessageBlock;
