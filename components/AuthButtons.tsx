
import React from 'react';

interface AuthButtonsProps {
    spotifyAuthenticated: boolean;
    googleAuthenticated: boolean;
    onSpotifyAuth: () => void;
    onGoogleAuth: () => void;
}

const CheckIcon: React.FC = () => (
    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
);

export const AuthButtons: React.FC<AuthButtonsProps> = ({ spotifyAuthenticated, googleAuthenticated, onSpotifyAuth, onGoogleAuth }) => {
    return (
        <div className="space-y-4">
            <h3 className="text-xl font-semibold text-center text-gray-300">Connect Your Accounts</h3>
            <button
                onClick={onSpotifyAuth}
                disabled={spotifyAuthenticated}
                className={`w-full flex items-center justify-center font-bold py-3 px-4 rounded-md transition duration-300 ease-in-out ${
                    spotifyAuthenticated
                        ? 'bg-green-800 text-green-300 cursor-default'
                        : 'bg-green-600 hover:bg-green-700 text-white'
                }`}
            >
                {spotifyAuthenticated ? <CheckIcon/> : null}
                {spotifyAuthenticated ? 'Spotify Connected' : 'Connect to Spotify'}
            </button>
            <button
                onClick={onGoogleAuth}
                disabled={googleAuthenticated}
                className={`w-full flex items-center justify-center font-bold py-3 px-4 rounded-md transition duration-300 ease-in-out ${
                    googleAuthenticated
                        ? 'bg-red-800 text-red-300 cursor-default'
                        : 'bg-red-600 hover:bg-red-700 text-white'
                }`}
            >
                {googleAuthenticated ? <CheckIcon/> : null}
                {googleAuthenticated ? 'YouTube Connected' : 'Connect to YouTube'}
            </button>
        </div>
    );
};
