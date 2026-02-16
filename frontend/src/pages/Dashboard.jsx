import React, { useEffect } from 'react';
import useStore from '../store';
import Sidebar from '../components/Sidebar';
import UploadZone from '../components/UploadZone';
import SummaryView from '../components/SummaryView';
import ChatView from '../components/ChatView';

const Dashboard = () => {
    const fetchDocuments = useStore((state) => state.fetchDocuments);
    const currentDocument = useStore((state) => state.currentDocument);
    const setCurrentDocument = useStore((state) => state.setCurrentDocument);

    useEffect(() => {
        fetchDocuments();
    }, [fetchDocuments]);

    return (
        <div className="flex h-screen bg-slate-50 overflow-hidden">
            <Sidebar
                onUploadClick={() => setCurrentDocument(null)}
                onDocumentClick={setCurrentDocument}
            />

            <div className="flex-1 flex flex-col overflow-hidden">
                {currentDocument ? (
                    <div className="flex-1 flex overflow-hidden">
                        {/* Main Content Area - Summary */}
                        <div className="flex-1 overflow-y-auto border-r border-slate-200">
                            <SummaryView document={currentDocument} />
                        </div>

                        {/* Right Panel - Chat */}
                        <div className="w-96 bg-white border-l border-slate-200 h-full">
                            <ChatView document={currentDocument} />
                        </div>
                    </div>
                ) : (
                    <div className="flex-1 overflow-y-auto">
                        <UploadZone onUploadComplete={() => { }} />
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
