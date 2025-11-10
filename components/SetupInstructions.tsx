import React, { useState } from 'react';

const InstructionStep: React.FC<{ number: number; title: string; children: React.ReactNode }> = ({ number, title, children }) => (
    <div className="mb-4">
        <h4 className="font-semibold text-lg text-gray-300 flex items-center">
            <span className="bg-green-500 text-gray-900 rounded-full h-6 w-6 flex items-center justify-center mr-3 font-bold text-sm">{number}</span>
            {title}
        </h4>
        <div className="pl-9 mt-1 text-gray-400 text-sm space-y-2">{children}</div>
    </div>
);

export const SetupInstructions: React.FC = () => {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div className="border border-gray-700 rounded-lg p-4">
            <button onClick={() => setIsOpen(!isOpen)} className="w-full text-left flex justify-between items-center">
                <h3 className="text-xl font-bold text-green-400">First-Time Setup: API Credentials</h3>
                <svg className={`w-6 h-6 transform transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </button>
            {isOpen && (
                <div className="mt-4 animate-fade-in">
                    <p className="text-gray-400 mb-4">This app uses the official Spotify and YouTube APIs, which requires you to provide your own developer credentials. This ensures your data is secure and private. Follow these steps once:</p>
                    
                    <div className="my-4 border-t border-gray-700"></div>

                    <h3 className="font-bold text-lg text-spotify mb-2 text-green-400">Spotify Client ID</h3>
                    <InstructionStep number={1} title="Go to Spotify Developer Dashboard">
                        <p>Visit <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noopener noreferrer" className="text-green-400 hover:underline">developer.spotify.com/dashboard</a> and log in.</p>
                    </InstructionStep>
                    <InstructionStep number={2} title="Create an App">
                        <p>Click "Create App", give it a name and description. Agree to the terms.</p>
                    </InstructionStep>
                    <InstructionStep number={3} title="Configure Redirect URI">
                        <p>Go to your new app's settings. Click "Edit Settings". Add the following URL to the "Redirect URIs" section: <strong>{window.location.href.split('?')[0].split('#')[0]}</strong></p>
                        <p className="text-xs text-yellow-400">This must be an exact match!</p>
                    </InstructionStep>
                     <InstructionStep number={4} title="Copy Client ID">
                        <p>You will see your Client ID on the dashboard. Copy it and paste it below.</p>
                    </InstructionStep>

                    <div className="my-4 border-t border-gray-700"></div>

                    <h3 className="font-bold text-lg text-youtube mb-2 text-red-400">Google API Key & Client ID</h3>
                     <InstructionStep number={1} title="Go to Google Cloud Console">
                        <p>Visit <a href="https://console.cloud.google.com/" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:underline">console.cloud.google.com</a> and create a new project.</p>
                    </InstructionStep>
                     <InstructionStep number={2} title="Enable YouTube Data API">
                        <p>In your project, go to "APIs & Services" &gt; "Library". Search for "YouTube Data API v3" and click "Enable".</p>
                    </InstructionStep>
                    <InstructionStep number={3} title="Create API Key">
                        <p>Go to "Credentials". Click "Create Credentials" &gt; "API key". Copy the key and paste it below.</p>
                    </InstructionStep>
                     <InstructionStep number={4} title="Create OAuth 2.0 Client ID">
                        <p>Click "Create Credentials" &gt; "OAuth client ID". Choose "Web application".</p>
                        <p>Under "Authorized JavaScript origins", add: <strong>{window.location.origin}</strong></p>
                        <p>Leave "Authorized redirect URIs" empty. Click "Create". Copy the Client ID and paste it below.</p>
                    </InstructionStep>
                </div>
            )}
        </div>
    );
};