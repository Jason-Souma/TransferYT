
import React, { useState, useEffect, useCallback } from 'react';
import { SpotifyTrack, YouTubePlaylistItem, TransferStatus, ProcessedTrack } from './types';
import { getSpotifyToken, getPlaylistDetails, getPlaylistTracks } from './services/spotifyService';
import { initGoogleClient, createPlaylist, searchForTrack, addTrackToPlaylist } from './services/youtubeService';
import { SetupInstructions } from './components/SetupInstructions';
import { CredentialsForm } from './components/CredentialsForm';
import { AuthButtons } from './components/AuthButtons';
import { PlaylistForm } from './components/PlaylistForm';
import { ProgressDisplay } from './components/ProgressDisplay';
import { SuccessDisplay } from './components/SuccessDisplay';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

const App: React.FC = () => {
    const [spotifyClientId, setSpotifyClientId] = useState<string>('');
    const [googleApiKey, setGoogleApiKey] = useState<string>('');
    const [googleClientId, setGoogleClientId] = useState<string>('');

    const [spotifyToken, setSpotifyToken] = useState<string | null>(null);
    const [googleToken, setGoogleToken] = useState<any | null>(null);

    const [playlistUrl, setPlaylistUrl] = useState<string>('');
    const [transferStatus, setTransferStatus] = useState<TransferStatus>(TransferStatus.Idle);
    const [processedTracks, setProcessedTracks] = useState<ProcessedTrack[]>([]);
    const [newPlaylistInfo, setNewPlaylistInfo] = useState<{ id: string; url: string } | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // Handle Spotify OAuth redirect
        const hash = window.location.hash;
        if (hash) {
            const token = new URLSearchParams(hash.substring(1)).get('access_token');
            if (token) {
                setSpotifyToken(token);
                const creds = localStorage.getItem('api_credentials');
                if (creds) {
                    const { spotifyClientId, googleApiKey, googleClientId } = JSON.parse(creds);
                    setSpotifyClientId(spotifyClientId);
                    setGoogleApiKey(googleApiKey);
                    setGoogleClientId(googleClientId);
                }
                window.location.hash = ''; // Clean the URL
            }
        }

        // Load credentials from local storage on initial load
        const storedCreds = localStorage.getItem('api_credentials');
        if (storedCreds) {
            const { spotifyClientId, googleApiKey, googleClientId } = JSON.parse(storedCreds);
            if (spotifyClientId && googleApiKey && googleClientId) {
                setSpotifyClientId(spotifyClientId);
                setGoogleApiKey(googleApiKey);
                setGoogleClientId(googleClientId);
            }
        }
    }, []);

    const handleCredentialsSubmit = (creds: { spotify: string; gApiKey: string; gClientId: string }) => {
        setSpotifyClientId(creds.spotify);
        setGoogleApiKey(creds.gApiKey);
        setGoogleClientId(creds.gClientId);
        localStorage.setItem('api_credentials', JSON.stringify({ spotifyClientId: creds.spotify, googleApiKey: creds.gApiKey, googleClientId: creds.gClientId }));
    };

    const handleSpotifyAuth = () => {
        getSpotifyToken(spotifyClientId);
    };

    const handleGoogleAuth = useCallback(() => {
        initGoogleClient(googleApiKey, googleClientId, (token) => {
            if (token && !token.error) {
                setGoogleToken(token);
            } else {
                setError('Google authentication failed. Please check your API Key and Client ID and ensure the popup was not blocked.');
            }
        });
    }, [googleApiKey, googleClientId]);
    
    const extractPlaylistId = (url: string): string | null => {
        try {
            const urlObj = new URL(url);
            const pathParts = urlObj.pathname.split('/');
            const playlistIndex = pathParts.findIndex(part => part === 'playlist');
            if (playlistIndex !== -1 && pathParts.length > playlistIndex + 1) {
                return pathParts[playlistIndex + 1];
            }
        } catch (e) {
            // It might not be a full URL, but just an ID
            if (url.length === 22 && !url.includes('/')) {
                return url;
            }
        }
        return null;
    };

    const handleTransfer = async () => {
        if (!spotifyToken || !googleToken) {
            setError('Authentication is required for both services.');
            return;
        }
        
        const playlistId = extractPlaylistId(playlistUrl);
        if (!playlistId) {
            setError('Invalid Spotify Playlist URL or ID.');
            return;
        }

        setError(null);
        setTransferStatus(TransferStatus.Fetching);
        setProcessedTracks([]);
        setNewPlaylistInfo(null);

        try {
            // 1. Get Spotify Playlist Info
            const playlistDetails = await getPlaylistDetails(playlistId, spotifyToken);
            const spotifyTracks = await getPlaylistTracks(playlistId, spotifyToken);
            
            setProcessedTracks(spotifyTracks.map(track => ({
                track,
                status: 'pending',
                youtubeVideoId: null
            })));

            // 2. Create YouTube Playlist
            setTransferStatus(TransferStatus.CreatingPlaylist);
            const newYtPlaylist = await createPlaylist(`[Transferred] ${playlistDetails.name}`, playlistDetails.description);
            if (!newYtPlaylist.id) {
                throw new Error("Failed to create YouTube playlist.");
            }
            setNewPlaylistInfo({ id: newYtPlaylist.id, url: `https://music.youtube.com/playlist?list=${newYtPlaylist.id}` });

            // 3. Search and Add Tracks
            setTransferStatus(TransferStatus.Processing);
            for (let i = 0; i < spotifyTracks.length; i++) {
                const track = spotifyTracks[i];
                const artist = track.track.artists[0]?.name || '';
                const title = track.track.name;

                let videoId: string | null = null;
                try {
                    videoId = await searchForTrack(`${title} ${artist}`);
                    if (videoId) {
                        await addTrackToPlaylist(newYtPlaylist.id, videoId);
                        updateTrackStatus(i, 'added', videoId);
                    } else {
                        updateTrackStatus(i, 'skipped');
                    }
                } catch (searchError) {
                    console.error(`Error processing track ${title}:`, searchError);
                    updateTrackStatus(i, 'error');
                }
                // Small delay to avoid hitting API rate limits
                await new Promise(resolve => setTimeout(resolve, 200));
            }

            setTransferStatus(TransferStatus.Completed);
        } catch (e: any) {
            console.error(e);
            setError(`An error occurred: ${e.message}. Check console for details.`);
            setTransferStatus(TransferStatus.Error);
        }
    };

    const updateTrackStatus = (index: number, status: ProcessedTrack['status'], youtubeVideoId: string | null = null) => {
        setProcessedTracks(prev => {
            const newTracks = [...prev];
            newTracks[index] = { ...newTracks[index], status, youtubeVideoId };
            return newTracks;
        });
    };

    const handleReset = () => {
        setPlaylistUrl('');
        setTransferStatus(TransferStatus.Idle);
        setProcessedTracks([]);
        setNewPlaylistInfo(null);
        setError(null);
    }
    
    const handleResetCredentials = () => {
        localStorage.removeItem('api_credentials');
        setSpotifyClientId('');
        setGoogleApiKey('');
        setGoogleClientId('');
        setSpotifyToken(null);
        setGoogleToken(null);
        handleReset();
    }

    const credentialsAreSet = spotifyClientId && googleApiKey && googleClientId;

    return (
        <div className="min-h-screen bg-gray-900 text-gray-200 flex flex-col font-sans">
            <Header />
            <main className="flex-grow container mx-auto p-4 md:p-8 flex flex-col items-center">
                <div className="w-full max-w-2xl bg-gray-800 rounded-lg shadow-xl p-6 space-y-6">
                    {!credentialsAreSet ? (
                        <>
                            <SetupInstructions />
                            <CredentialsForm onSubmit={handleCredentialsSubmit} />
                        </>
                    ) : (
                        <>
                            {error && <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-md" role="alert">{error}</div>}
                            
                            {(transferStatus === TransferStatus.Idle || transferStatus === TransferStatus.Error) && (
                                <AuthButtons
                                    spotifyAuthenticated={!!spotifyToken}
                                    googleAuthenticated={!!googleToken}
                                    onSpotifyAuth={handleSpotifyAuth}
                                    onGoogleAuth={handleGoogleAuth}
                                />
                            )}
                            
                            {spotifyToken && googleToken && transferStatus !== TransferStatus.Completed && (
                                <PlaylistForm
                                    playlistUrl={playlistUrl}
                                    setPlaylistUrl={setPlaylistUrl}
                                    onTransfer={handleTransfer}
                                    isLoading={transferStatus !== TransferStatus.Idle && transferStatus !== TransferStatus.Error}
                                />
                            )}
                            
                            {transferStatus !== TransferStatus.Idle && transferStatus !== TransferStatus.Completed && transferStatus !== TransferStatus.Error && (
                                <ProgressDisplay status={transferStatus} processedTracks={processedTracks} />
                            )}

                            {transferStatus === TransferStatus.Completed && newPlaylistInfo && (
                                <SuccessDisplay playlistInfo={newPlaylistInfo} processedTracks={processedTracks} onReset={handleReset} />
                            )}
                        </>
                    )}
                     {credentialsAreSet && <button onClick={handleResetCredentials} className="text-sm text-gray-500 hover:text-red-400 transition-colors">Reset API Credentials</button>}
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default App;
