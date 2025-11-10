
import React, { useState } from 'react';

interface Props {
    onSubmit: (creds: { spotify: string; gApiKey: string; gClientId: string }) => void;
}

export const CredentialsForm: React.FC<Props> = ({ onSubmit }) => {
    const [spotify, setSpotify] = useState('');
    const [gApiKey, setGApiKey] = useState('');
    const [gClientId, setGClientId] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (spotify && gApiKey && gClientId) {
            onSubmit({ spotify, gApiKey, gClientId });
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="spotify-client-id" className="block text-sm font-medium text-gray-400">Spotify Client ID</label>
                <input
                    type="text"
                    id="spotify-client-id"
                    value={spotify}
                    onChange={(e) => setSpotify(e.target.value)}
                    className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-green-500 focus:border-green-500"
                    placeholder="Enter your Spotify Client ID"
                    required
                />
            </div>
            <div>
                <label htmlFor="google-api-key" className="block text-sm font-medium text-gray-400">Google API Key</label>
                <input
                    type="text"
                    id="google-api-key"
                    value={gApiKey}
                    onChange={(e) => setGApiKey(e.target.value)}
                    className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-red-500 focus:border-red-500"
                    placeholder="Enter your Google API Key"
                    required
                />
            </div>
            <div>
                <label htmlFor="google-client-id" className="block text-sm font-medium text-gray-400">Google Client ID</label>
                <input
                    type="text"
                    id="google-client-id"
                    value={gClientId}
                    onChange={(e) => setGClientId(e.target.value)}
                    className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-red-500 focus:border-red-500"
                    placeholder="Enter your Google Client ID"
                    required
                />
            </div>
            <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition duration-300 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!spotify || !gApiKey || !gClientId}
            >
                Save Credentials
            </button>
        </form>
    );
};
