import React from 'react';
import useStore from '../store';
import { FileText, Plus, MessageSquare, BarChart2, LogOut } from 'lucide-react';

const Sidebar = ({ onUploadClick, onDocumentClick }) => {
    const documents = useStore((state) => state.documents);
    const currentDocument = useStore((state) => state.currentDocument);
    const logout = useStore((state) => state.logout);

    return (
        <div className="w-64 bg-slate-900 text-slate-300 flex flex-col h-full border-r border-slate-800">
            <div className="p-6 border-b border-slate-800 flex items-center space-x-2">
                <FileText className="h-6 w-6 text-blue-500" />
                <span className="text-xl font-bold text-white">TextIntel</span>
            </div>

            <div className="p-4">
                <button
                    onClick={onUploadClick}
                    className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg flex items-center justify-center space-x-2 hover:bg-blue-700 transition"
                >
                    <Plus className="h-4 w-4" />
                    <span>New Upload</span>
                </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-2 space-y-1">
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">History</div>
                {documents.map((doc) => (
                    <button
                        key={doc.id}
                        onClick={() => onDocumentClick(doc)}
                        className={`w-full text-left px-3 py-2 rounded-lg flex items-center space-x-2 transition ${currentDocument?.id === doc.id ? 'bg-slate-800 text-white' : 'hover:bg-slate-800 hover:text-white'
                            }`}
                    >
                        <FileText className="h-4 w-4 flex-shrink-0" />
                        <span className="truncate text-sm">{doc.title}</span>
                    </button>
                ))}
                {documents.length === 0 && (
                    <p className="text-sm text-slate-500 text-center py-4">No documents yet.</p>
                )}
            </div>

            <div className="p-4 border-t border-slate-800">
                <button
                    onClick={logout}
                    className="w-full flex items-center space-x-2 px-3 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
                >
                    <LogOut className="h-4 w-4" />
                    <span>Sign Out</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
