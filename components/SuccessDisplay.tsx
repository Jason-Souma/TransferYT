
import React from 'react';
import { ProcessedTrack } from '../types';

interface SuccessDisplayProps {
    playlistInfo: { id: string; url: string };
    processedTracks: ProcessedTrack[];
    onReset: () => void;
}

export const SuccessDisplay: React.FC<SuccessDisplayProps> = ({ playlistInfo, processedTracks, onReset }) => {
    const addedCount = processedTracks.filter(t => t.status === 'added').length;
    const skippedCount = processedTracks.filter(t => t.status === 'skipped').length;
    const errorCount = processedTracks.filter(t => t.status === 'error').length;
    
    return (
        <div className="text-center space-y-6 flex flex-col items-center">
            <div className="bg-green-500 text-white rounded-full h-16 w-16 flex items-center justify-center">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-100">Transfer Complete!</h2>
            
            <div className="text-gray-300">
                <p>Successfully processed {processedTracks.length} tracks.</p>
                <ul className="list-disc list-inside">
                    <li className="text-green-400">Added: {addedCount}</li>
                    <li className="text-yellow-400">Skipped: {skippedCount}</li>
                    <li className="text-red-400">Errors: {errorCount}</li>
                </ul>
            </div>

            <a
                href={playlistInfo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-md transition duration-300 ease-in-out transform hover:scale-105"
            >
                Open YouTube Music Playlist
            </a>

            <button
                onClick={onReset}
                className="bg-gray-600 hover:bg-gray-700 text-gray-200 font-bold py-2 px-4 rounded-md transition duration-300"
            >
                Transfer Another Playlist
            </button>
        </div>
    );
};
