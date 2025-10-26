import React from 'react';

const BrainIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M12 5a3.5 3.5 0 0 0-3.5 3.5c0 2.25 1 4 1 4.5 0 1 .5 1.5 1.5 1.5s1.5-.5 1.5-1.5c0-.5 1-2.25 1-4.5A3.5 3.5 0 0 0 12 5Z" />
        <path d="M4.5 10.5c0 1 .5 1.5 1.5 1.5s1.5-.5 1.5-1.5c0-.5 1-2.25 1-4.5a3.5 3.5 0 0 0-7 0c0 2.25 1 4 1 4.5Z" />
        <path d="M19.5 10.5c0 1 .5 1.5 1.5 1.5s1.5-.5 1.5-1.5c0-.5-1-2.25-1-4.5a3.5 3.5 0 0 0-7 0c0 2.25 1 4 1 4.5Z" />
        <path d="M4 14.5c0 1.5 1 2.5 2 2.5s2-1 2-2.5" />
        <path d="M16 14.5c0 1.5 1 2.5 2 2.5s2-1 2-2.5" />
        <path d="M12 14.5v2.5c0 .5 0 1.5-1.5 1.5s-1.5-1-1.5-1.5V14.5" />
    </svg>
);


export const Header: React.FC = () => {
  return (
    <header className="bg-gray-900/50 border-b border-gray-700 backdrop-blur-md sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4 flex items-center justify-center">
         <BrainIcon className="h-8 w-8 text-cyan-400 mr-3" />
        <h1 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          AI Earnings Call Summarizer
        </h1>
      </div>
    </header>
  );
};