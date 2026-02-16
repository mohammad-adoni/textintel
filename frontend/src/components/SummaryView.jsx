import React, { useState } from 'react';
import { Settings, Copy, Share2, Download, BarChart2 } from 'lucide-react';
import api from '../api';

const SummaryView = ({ document }) => {
    const [mode, setMode] = useState('Abstractive');
    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('summary');

    const generateSummary = async (selectedMode) => {
        setLoading(true);
        setMode(selectedMode);
        try {
            const response = await api.post('/documents/summarize', {
                document_id: document.id,
                mode: selectedMode,
                language: 'en' // Could be dynamic
            });
            setSummary(response.data);
        } catch (error) {
            console.error("Summary generation failed", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto p-6">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-slate-800 truncate">{document.title}</h2>
                <div className="flex space-x-2">
                    {['Extractive', 'Abstractive', 'Bullet', 'ELI5'].map((m) => (
                        <button
                            key={m}
                            onClick={() => generateSummary(m)}
                            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${mode === m ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                }`}
                        >
                            {m}
                        </button>
                    ))}
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="border-b border-slate-200 px-6 py-4 flex items-center justify-between bg-slate-50">
                    <div className="flex space-x-6">
                        <button
                            onClick={() => setActiveTab('summary')}
                            className={`text-sm font-medium transition border-b-2 pb-4 -mb-4 ${activeTab === 'summary' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                        >
                            Summary
                        </button>
                        <button
                            onClick={() => setActiveTab('original')}
                            className={`text-sm font-medium transition border-b-2 pb-4 -mb-4 ${activeTab === 'original' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                        >
                            Original Text
                        </button>
                    </div>
                    <div className="flex space-x-2">
                        <button className="p-2 text-slate-400 hover:text-blue-600 transition" title="Copy">
                            <Copy className="h-4 w-4" />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-blue-600 transition" title="Download PDF">
                            <Download className="h-4 w-4" />
                        </button>
                    </div>
                </div>

                <div className="p-8 min-h-[400px]">
                    {loading ? (
                        <div className="space-y-4 animate-pulse">
                            <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                            <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                            <div className="h-4 bg-slate-200 rounded w-5/6"></div>
                            <div className="h-4 bg-slate-200 rounded w-2/3"></div>
                        </div>
                    ) : activeTab === 'summary' ? (
                        summary ? (
                            <div className="prose prose-slate max-w-none">
                                {/* Simple formatting for bullets */}
                                {summary.mode === 'Bullet' ? (
                                    <ul className="list-disc pl-5 space-y-2">
                                        {summary.summary_text.split('\n').map((line, i) => (
                                            line.trim().startsWith('-') ? <li key={i}>{line.trim().substring(1).trim()}</li> : <p key={i}>{line}</p>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-lg leading-relaxed text-slate-700">{summary.summary_text}</p>
                                )}
                                <div className="mt-8 pt-6 border-t border-slate-100 flex items-center text-sm text-slate-500 space-x-6">
                                    <div className="flex items-center space-x-2">
                                        <BarChart2 className="h-4 w-4" />
                                        <span>Compression: {(summary.compression_ratio * 100).toFixed(0)}%</span>
                                    </div>
                                    {/* Placeholder metrics */}
                                    <div>Reading Time: ~{(summary.summary_text.split(' ').length / 200).toFixed(1)} min</div>
                                </div>
                            </div>
                        ) : (
                            <div className="text-center py-20 text-slate-400">
                                <p>Select a mode above to generate a summary.</p>
                            </div>
                        )
                    ) : (
                        <div className="prose prose-slate max-w-none">
                            <p className="whitespace-pre-wrap text-slate-600">{document.content}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SummaryView;
