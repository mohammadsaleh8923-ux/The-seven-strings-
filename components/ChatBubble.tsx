import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Message, Sender } from '../types';
import { Terminal, ShieldAlert, Cpu, ChevronRight, Play, Eye, X, Globe, Wifi } from 'lucide-react';
import { ProjectViewer } from './ProjectViewer';

interface ChatBubbleProps {
  message: Message;
  onExecuteCode?: (code: string, language: string) => void;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ message, onExecuteCode }) => {
  const isAI = message.sender === Sender.AI;
  const isArabic = /[\u0600-\u06FF]/.test(message.text);
  const [showPreview, setShowPreview] = useState(false);
  const [previewContent, setPreviewContent] = useState('');

  const handleDeploy = (code: string) => {
    setPreviewContent(code);
    setShowPreview(true);
  };

  // Helper to detect and extract Project JSON
  const renderContent = () => {
    if (!isAI) return <div className="text-xs md:text-base">{message.text}</div>;

    // Strict regex to find the json:project block
    const projectRegex = /```json:project\s*([\s\S]*?)\s*```/;
    const projectMatch = message.text.match(projectRegex);
    
    let validProjectData = null;

    // Only attempt to parse if we have a closed block
    if (projectMatch) {
      try {
        const jsonContent = projectMatch[1].trim();
        // Defensive parsing
        const parsed = JSON.parse(jsonContent);
        // Ensure structure is correct
        if (parsed && typeof parsed === 'object' && Array.isArray(parsed.files) && parsed.files.length > 0) {
            validProjectData = parsed;
        }
      } catch (e) {
        // If parsing fails (e.g. streaming not done, or bad json), validProjectData remains null.
        // We will fall through to standard render, which shows the raw code block.
        console.debug("Project JSON incomplete or malformed, rendering raw text.");
      }
    }

    if (validProjectData) {
      // Remove the JSON block from the standard text flow
      const otherContent = message.text.replace(projectMatch![0], '');
      
      return (
        <div className="w-full">
           {otherContent.trim() && (
             <div className="markdown-body text-xs md:text-base mb-4">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{otherContent}</ReactMarkdown>
             </div>
           )}
           <ProjectViewer data={validProjectData} />
        </div>
      );
    }

    // Standard Render (Fallback or Normal Text)
    return (
        <div 
          className={`markdown-body text-xs md:text-base break-words relative z-10 ${isArabic ? 'dir-rtl' : ''}`}
          dir={isArabic ? 'rtl' : 'auto'}
        >
          <ReactMarkdown 
            remarkPlugins={[remarkGfm]}
            components={{
                a: ({node, ...props}) => <a {...props} className="text-white underline decoration-hacker-alert hover:bg-hacker-alert/20" />,
                p: ({node, ...props}) => <p {...props} className="my-2 leading-relaxed" />,
                ul: ({node, ...props}) => <ul {...props} className="list-disc pl-5 my-2 marker:text-hacker-alert" />,
                ol: ({node, ...props}) => <ol {...props} className="list-decimal pl-5 my-2 marker:text-hacker-alert" />,
                code: ({node, className, children, ...props}) => {
                    const match = /language-(\w+)/.exec(className || '')
                    const language = match ? match[1] : '';
                    const isExec = ['python', 'bash', 'sh', 'javascript'].includes(language);
                    const isWeb = ['html', 'html5'].includes(language);
                    
                    // Handle json:project that didn't parse correctly as a standard JSON block
                    const displayLanguage = language === 'json:project' ? 'json' : language;
                    const codeString = String(children).replace(/\n$/, '');

                    return match ? (
                        <div className="border border-gray-800 my-4 rounded-none bg-black shadow-2xl overflow-hidden">
                            {/* Code Header */}
                            <div className="bg-gray-900/80 px-2 py-1 text-[10px] text-gray-400 border-b border-gray-800 uppercase flex justify-between items-center backdrop-blur-sm">
                                <span className="flex items-center gap-2"><Cpu className="w-3 h-3" /> {displayLanguage}</span>
                                <div className="flex gap-2">
                                    {isExec && isAI && (
                                      <button 
                                        onClick={() => onExecuteCode && onExecuteCode(codeString, language)}
                                        className="flex items-center gap-1 bg-hacker-green/10 hover:bg-hacker-green hover:text-black text-hacker-green border border-hacker-green/50 px-2 py-0.5 transition-all text-[10px] font-bold"
                                      >
                                        <Play className="w-3 h-3" /> EXECUTE
                                      </button>
                                    )}
                                    {isWeb && isAI && (
                                      <button 
                                        onClick={() => handleDeploy(codeString)}
                                        className="flex items-center gap-1 bg-hacker-cyan/10 hover:bg-hacker-cyan hover:text-black text-hacker-cyan border border-hacker-cyan/50 px-2 py-0.5 transition-all text-[10px] font-bold"
                                      >
                                        <Eye className="w-3 h-3" /> DEPLOY_VIEW
                                      </button>
                                    )}
                                </div>
                            </div>
                            {/* Code Body */}
                            <code {...props} className={`language-${displayLanguage} block p-3 whitespace-pre-wrap text-xs md:text-sm text-gray-300 font-mono overflow-x-auto selection:bg-hacker-green selection:text-black`}>
                                {children}
                            </code>
                        </div>
                    ) : (
                        <code {...props} className="bg-hacker-green/10 text-hacker-green border border-hacker-green/20 px-1 py-0.5 text-xs font-bold rounded-none">
                        {children}
                        </code>
                    )
                },
                blockquote: ({node, ...props}) => <blockquote {...props} className="border-l-2 border-hacker-alert pl-4 italic text-gray-500 my-2" />
            }}
          >
            {message.text}
          </ReactMarkdown>
        </div>
    );
  };

  return (
    <>
      <div className={`flex w-full mb-6 font-mono group ${isAI ? 'justify-start' : 'justify-end'}`}>
        
        <div className={`w-full max-w-[98%] md:max-w-[85%] border-l-2 ${
            isAI ? 'border-hacker-green pl-2 md:pl-4' : 'border-hacker-cyan pl-2 md:pl-4 flex flex-col items-end'
        }`}>
          
          {/* Header Log Line */}
          <div className={`flex items-center gap-2 mb-1 text-[10px] md:text-sm ${
              isAI ? 'text-hacker-dimGreen' : 'text-hacker-cyan/70'
          } w-full`}>
             <span className="opacity-50">[{new Date(message.timestamp).toLocaleTimeString('en-US', { hour12: false })}]</span>
             {isAI ? (
                 <span className="flex items-center gap-1 font-bold">
                     <Terminal className="w-3 h-3" /> ROOT@NETRUNNER
                 </span>
             ) : (
                 <span className="flex items-center gap-1 font-bold text-right ml-auto">
                     USER@LOCAL <ChevronRight className="w-3 h-3" />
                 </span>
             )}
          </div>

          {/* Content Box */}
          <div className={`relative w-full p-3 md:p-4 bg-hacker-black/80 border ${
               isAI 
                 ? 'border-hacker-green/20 shadow-[0_0_10px_rgba(0,255,65,0.05)] text-hacker-green' 
                 : 'border-hacker-cyan/20 shadow-[0_0_10px_rgba(0,243,255,0.05)] text-hacker-cyan text-right'
          }`}>
               {/* Background Grid Pattern */}
               <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,65,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,65,0.03)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

               {message.isError ? (
                   <div className="flex items-center gap-2 text-hacker-alert font-bold animate-pulse">
                      <ShieldAlert className="w-5 h-5" />
                      <span>KERNEL_PANIC: {message.text}</span>
                   </div>
               ) : (
                  renderContent()
               )}
          </div>
        </div>
      </div>

      {/* Live Preview Modal */}
      {showPreview && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
          <div className="w-full max-w-4xl h-[80vh] bg-white border-2 border-hacker-cyan shadow-[0_0_50px_rgba(0,243,255,0.2)] flex flex-col animate-in fade-in zoom-in duration-200">
            <div className="bg-gray-900 text-white p-2 flex justify-between items-center border-b border-hacker-cyan">
              <div className="flex items-center gap-2 text-xs font-mono">
                <Globe className="w-4 h-4 text-hacker-cyan" />
                <span>PHISHING_PAYLOAD_PREVIEW :: LOCALHOST:8080</span>
                <span className="bg-red-500 text-white px-1 ml-2 text-[10px] font-bold animate-pulse">LIVE</span>
              </div>
              <button onClick={() => setShowPreview(false)} className="hover:text-hacker-cyan transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 bg-white relative">
               <iframe 
                 srcDoc={previewContent}
                 className="w-full h-full border-none"
                 sandbox="allow-scripts allow-forms allow-same-origin"
                 title="Payload Preview"
               />
               {/* Overlay to remind user this is a safe environment */}
               <div className="absolute bottom-2 right-2 bg-black/80 text-hacker-cyan px-2 py-1 text-[10px] font-mono border border-hacker-cyan pointer-events-none">
                 SANDBOX_MODE_ENABLED
               </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};