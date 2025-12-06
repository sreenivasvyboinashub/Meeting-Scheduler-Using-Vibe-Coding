import React, { useState } from 'react';
import { Calendar, Layers, Clock, AlertCircle } from 'lucide-react';
import { FileUpload } from './components/FileUpload';
import { AgendaTimeline } from './components/AgendaTimeline';
import { Stakeholders } from './components/Stakeholders';
import { TimeChart } from './components/TimeChart';
import { ChatBot } from './components/ChatBot';
import { FileData, MeetingAgenda } from './types';
import { generateAgenda } from './services/geminiService';

const App: React.FC = () => {
  const [agenda, setAgenda] = useState<MeetingAgenda | null>(null);
  const [currentFile, setCurrentFile] = useState<FileData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = async (file: FileData) => {
    setCurrentFile(file);
    setLoading(true);
    setError(null);
    setAgenda(null);

    try {
      const data = await generateAgenda(file);
      setAgenda(data);
    } catch (err) {
      setError("Failed to generate agenda. Please check your API key and try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans text-slate-900">
      
      {/* Left Sidebar */}
      <aside className="w-full md:w-80 lg:w-96 bg-white border-r border-slate-200 flex flex-col h-auto md:h-screen sticky top-0 z-20">
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center gap-3 text-primary">
            <div className="p-2 bg-primary/10 rounded-lg">
                <Calendar className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">AgendaGenius</h1>
          </div>
          <p className="mt-2 text-sm text-slate-500">
            Upload your document to generate a structured meeting agenda automatically.
          </p>
        </div>

        <div className="p-6 flex-1 overflow-y-auto space-y-8">
            <section>
                <h3 className="text-sm font-semibold text-slate-900 mb-3 uppercase tracking-wider">Source Document</h3>
                <FileUpload onFileSelect={handleFileSelect} isLoading={loading} />
            </section>

            {error && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm flex gap-2 items-start">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <p>{error}</p>
                </div>
            )}

            {agenda && (
                <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-500">
                     {/* Overview Card */}
                    <div className="p-5 bg-slate-50 rounded-xl border border-slate-100">
                        <h3 className="text-sm font-semibold text-slate-900 mb-2">Meeting Overview</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{agenda.overview}</p>
                    </div>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                            <Layers className="w-5 h-5 text-indigo-600 mb-2" />
                            <p className="text-2xl font-bold text-slate-900">{agenda.agendaItems.length}</p>
                            <p className="text-xs text-slate-500 font-medium">Topics</p>
                        </div>
                        <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                            <Clock className="w-5 h-5 text-emerald-600 mb-2" />
                            <p className="text-2xl font-bold text-slate-900">
                                {agenda.agendaItems.reduce((acc, item) => acc + item.durationMinutes, 0)}m
                            </p>
                            <p className="text-xs text-slate-500 font-medium">Duration</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
        
        <div className="p-4 border-t border-slate-100 text-center text-xs text-slate-400">
             Powered by Google Gemini 2.5 Flash & 3 Pro
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto h-screen relative bg-slate-50/50">
        {!agenda && !loading && !error && (
            <div className="h-full flex flex-col items-center justify-center p-8 text-center text-slate-400">
                <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6">
                    <Calendar className="w-10 h-10 text-slate-300" />
                </div>
                <h2 className="text-xl font-semibold text-slate-700 mb-2">No Agenda Generated Yet</h2>
                <p className="max-w-md">Upload a project document, brief, or notes on the left to get started with your meeting plan.</p>
            </div>
        )}

        {agenda && (
            <div className="p-6 lg:p-12 max-w-5xl mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-500">
                
                <header className="mb-10">
                    <div className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
                        Generated Agenda
                    </div>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                        {agenda.title}
                    </h1>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Timeline Column */}
                    <div className="lg:col-span-2 space-y-8">
                        <section>
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-xl font-bold text-slate-800">Timeline</h3>
                            </div>
                            <AgendaTimeline items={agenda.agendaItems} />
                        </section>
                    </div>

                    {/* Right Sidebar Details */}
                    <div className="space-y-6">
                        <Stakeholders stakeholders={agenda.stakeholders} />
                        <TimeChart items={agenda.agendaItems} />
                    </div>
                </div>
            </div>
        )}
      </main>

      {/* Chatbot Overlay */}
      <ChatBot file={currentFile} />
      
    </div>
  );
};

export default App;