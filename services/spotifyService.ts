import { SPOTIFY_SCOPES } from '../constants';
import { SpotifyPlaylist, SpotifyTrack } from '../types';

const API_BASE_URL = 'https://api.spotify.com/v1';

export const getSpotifyToken = (clientId: string) => {
    const redirectUri = window.location.href.split('?')[0].split('#')[0];
    const authUrl = new URL("https://accounts.spotify.com/authorize");
    authUrl.search = new URLSearchParams({
        response_type: 'token',
        client_id: clientId,
        scope: SPOTIFY_SCOPES,
        redirect_uri: redirectUri,
        show_dialog: 'true',
    }).toString();
    window.location.href = authUrl.toString();
};

async function spotifyFetch<T,>(endpoint: string, token: string): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`Spotify API Error: ${errorData.error?.message || response.statusText}`);
    }
    return response.json() as Promise<T>;
}


export const getPlaylistDetails = async (playlistId: string, token: string): Promise<SpotifyPlaylist> => {
    return spotifyFetch(`/playlists/${playlistId}`, token);
};

export const getPlaylistTracks = async (playlistId: string, token: string): Promise<SpotifyTrack[]> => {
    let tracks: SpotifyTrack[] = [];
    let nextUrl: string | null = `/playlists/${playlistId}/tracks?limit=50`;

    while (nextUrl) {
        const response: SpotifyPlaylist['tracks'] = await spotifyFetch(nextUrl, token);
        tracks = tracks.concat(response.items.filter(item => item.track)); // Filter out null tracks
        nextUrl = response.next ? response.next.replace(API_BASE_URL, '') : null;
    }

    return tracks;
};