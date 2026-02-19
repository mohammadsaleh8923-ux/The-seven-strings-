
import React, { useState } from 'react';
import { Folder, File, Code, FileJson, FileText, Download, Terminal, ChevronRight, Layout } from 'lucide-react';

interface ProjectFile {
  name: string;
  language: string;
  content: string;
}

interface ProjectData {
  name: string;
  description: string;
  files: ProjectFile[];
}

interface ProjectViewerProps {
  data: ProjectData;
}

export const ProjectViewer: React.FC<ProjectViewerProps> = ({ data }) => {
  // Ensure we have files to display
  const initialFile = data.files && data.files.length > 0 ? data.files[0] : { name: 'error.log', language: 'text', content: 'No files generated.' };
  const [selectedFile, setSelectedFile] = useState<ProjectFile>(initialFile);

  const getIcon = (name: string) => {
    if (name.endsWith('.py')) return <Terminal className="w-3 h-3 text-yellow-400" />;
    if (name.endsWith('.js')) return <Code className="w-3 h-3 text-yellow-400" />;
    if (name.endsWith('.json')) return <FileJson className="w-3 h-3 text-hacker-dimGreen" />;
    if (name.endsWith('.md')) return <FileText className="w-3 h-3 text-blue-400" />;
    return <File className="w-3 h-3 text-gray-400" />;
  };

  return (
    <div className="w-full border border-hacker-green/30 bg-black my-4 font-mono shadow-[0_0_20px_rgba(0,255,65,0.05)]">
      {/* Project Header */}
      <div className="bg-hacker-dark/90 border-b border-hacker-green/30 p-2 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Layout className="w-4 h-4 text-hacker-green" />
          <span className="text-xs font-bold text-hacker-green uppercase tracking-widest">PROJECT_ROOT :: {data.name}</span>
        </div>
        <div className="text-[10px] text-gray-500 uppercase">{data.description}</div>
      </div>

      <div className="flex flex-col md:flex-row h-[400px]">
        {/* Sidebar / File Tree */}
        <div className="w-full md:w-1/3 border-b md:border-b-0 md:border-r border-hacker-green/20 bg-black/50 overflow-y-auto">
          <div className="p-2 text-[10px] text-gray-500 uppercase tracking-wider border-b border-gray-900 mb-1">
            Directory_Structure
          </div>
          <div className="px-2">
             <div className="flex items-center gap-2 text-hacker-green/80 text-xs py-1">
                 <Folder className="w-3 h-3" />
                 <span>/root/{data.name}/</span>
             </div>
             <div className="ml-4 border-l border-gray-800 pl-2 mt-1 space-y-1">
                {data.files.map((file, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedFile(file)}
                    className={`w-full flex items-center gap-2 px-2 py-1.5 text-xs text-left transition-all ${
                      selectedFile.name === file.name 
                        ? 'bg-hacker-green/20 text-hacker-green border-r-2 border-hacker-green' 
                        : 'text-gray-400 hover:text-hacker-dimGreen hover:bg-gray-900'
                    }`}
                  >
                    {getIcon(file.name)}
                    <span className="truncate">{file.name}</span>
                  </button>
                ))}
             </div>
          </div>
        </div>

        {/* Code View Area */}
        <div className="flex-1 flex flex-col min-w-0 bg-[#050505]">
          {/* File Tab Header */}
          <div className="flex items-center justify-between bg-gray-900/50 border-b border-gray-800 px-3 py-1">
            <span className="text-xs text-gray-300 flex items-center gap-2">
               {getIcon(selectedFile.name)}
               {selectedFile.name}
            </span>
            <span className="text-[10px] text-gray-600 uppercase">{selectedFile.language}</span>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-auto p-3 relative">
            <pre className="text-xs md:text-sm text-gray-300 font-mono whitespace-pre-wrap">
              <code>{selectedFile.content}</code>
            </pre>
          </div>

          {/* Footer Actions */}
          <div className="bg-black border-t border-gray-900 p-2 flex justify-end gap-2">
              <button 
                className="flex items-center gap-1 text-[10px] bg-hacker-green/10 text-hacker-green hover:bg-hacker-green hover:text-black border border-hacker-green/50 px-2 py-1 transition-all uppercase font-bold"
                onClick={() => {
                    // Simulation of download
                    alert(`Downloading ${selectedFile.name} to local drive...`);
                }}
              >
                  <Download className="w-3 h-3" /> Save_File
              </button>
          </div>
        </div>
      </div>
    </div>
  );
};