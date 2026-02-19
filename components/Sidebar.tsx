
import React from 'react';
import { Settings, Terminal, Plus, Trash2, Shield, Activity, HardDrive } from 'lucide-react';
import { ChatSession } from '../types';

interface SidebarProps {
  sessions: ChatSession[];
  currentSessionId: string | null;
  onNewSession: () => void;
  onSelectSession: (id: string) => void;
  onDeleteSession: (id: string, e: React.MouseEvent) => void;
  showSettings: boolean;
  onToggleSettings: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  sessions,
  currentSessionId,
  onNewSession,
  onSelectSession,
  onDeleteSession,
  showSettings,
  onToggleSettings
}) => {
  return (
    <div className="flex flex-col h-full bg-black border-r border-hacker-green/20 w-64 md:w-72 font-mono">
      {/* Header */}
      <div className="p-4 border-b border-hacker-green/20 bg-hacker-dark">
        <div className="flex items-center gap-2 mb-6">
          <Shield className="w-6 h-6 text-hacker-alert animate-pulse" />
          <div>
            <h1 className="text-lg font-bold text-hacker-green tracking-widest">NETRUNNER</h1>
            <div className="text-[10px] text-hacker-dimGreen">V.2.0.4 [UNRESTRICTED]</div>
          </div>
        </div>
        <button
          onClick={onNewSession}
          className="w-full group flex items-center justify-center gap-2 px-4 py-2 border border-hacker-green text-hacker-green hover:bg-hacker-green hover:text-black transition-all text-sm uppercase tracking-wider"
        >
          <Plus className="w-4 h-4" />
          INIT_NEW_SHELL
        </button>
      </div>

      {/* Session List */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        <div className="px-2 py-1 text-[10px] text-gray-600 uppercase tracking-widest border-b border-gray-900 mb-2">
            Active Operations
        </div>
        {sessions.length === 0 && (
          <div className="text-center text-gray-700 mt-10 text-xs font-mono">
            <HardDrive className="w-8 h-8 mx-auto mb-2 opacity-20" />
            <p>[NO_LOGS_FOUND]</p>
          </div>
        )}
        {sessions.map((session) => (
          <div
            key={session.id}
            onClick={() => onSelectSession(session.id)}
            className={`group flex items-center justify-between px-3 py-2 cursor-pointer transition-all border-l-2 text-xs md:text-sm ${
              currentSessionId === session.id
                ? 'border-hacker-green bg-hacker-green/10 text-hacker-green'
                : 'border-transparent text-gray-500 hover:text-hacker-dimGreen hover:bg-gray-900'
            }`}
          >
            <div className="flex items-center gap-3 overflow-hidden">
              <Terminal className="w-3 h-3 shrink-0" />
              <span className="truncate font-mono">{session.title}</span>
            </div>
            <button
              onClick={(e) => onDeleteSession(session.id, e)}
              className="opacity-0 group-hover:opacity-100 p-1 hover:text-hacker-alert transition-colors"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>

      {/* Footer / Toggle Settings */}
      <div className="p-2 border-t border-hacker-green/20 bg-black">
        <div className="mb-2 px-2">
             <div className="flex justify-between text-[10px] text-hacker-dimGreen mb-1">
                <span>CPU_LOAD</span>
                <span>12%</span>
             </div>
             <div className="w-full h-1 bg-gray-900">
                <div className="h-full bg-hacker-dimGreen w-[12%] animate-pulse"></div>
             </div>
        </div>
        <button
          onClick={onToggleSettings}
          className={`w-full flex items-center gap-3 px-3 py-3 border border-gray-800 text-xs uppercase tracking-wider transition-colors ${
            showSettings ? 'bg-hacker-green/10 text-hacker-green border-hacker-green' : 'text-gray-500 hover:border-hacker-dimGreen hover:text-hacker-dimGreen'
          }`}
        >
          {showSettings ? <Activity className="w-4 h-4 animate-spin" /> : <Settings className="w-4 h-4" />}
          <span>KERNEL_CONFIG</span>
        </button>
      </div>
    </div>
  );
};