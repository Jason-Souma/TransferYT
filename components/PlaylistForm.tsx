
import React from 'react';

interface PlaylistFormProps {
    playlistUrl: string;
    setPlaylistUrl: (url: string) => void;
    onTransfer: () => void;
    isLoading: boolean;
}

export const PlaylistForm: React.FC<PlaylistFormProps> = ({ playlistUrl, setPlaylistUrl, onTransfer, isLoading }) => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onTransfer();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="playlist-url" className="block text-sm font-medium text-gray-300">Spotify Playlist URL or ID</label>
                <input
                    type="text"
                    id="playlist-url"
                    value={playlistUrl}
                    onChange={(e) => setPlaylistUrl(e.target.value)}
                    className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g., https://open.spotify.com/playlist/..."
                    required
                />
            </div>
            <button
                type="submit"
                disabled={isLoading || !playlistUrl}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-md transition duration-300 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
                {isLoading ? (
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                ) : 'Transfer Playlist'}
            </button>
        </form>
    );
};
