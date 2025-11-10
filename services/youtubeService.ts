
import { YOUTUBE_SCOPES } from '../constants';
import { YouTubePlaylistItem } from '../types';

declare global {
    interface Window {
        gapi: any;
        google: any;
    }
}

let gapiInited = false;
let gisInited = false;
let tokenClient: any;

export const initGoogleClient = (apiKey: string, clientId: string, callback: (token: any) => void) => {
    const initGapiClient = () => {
        window.gapi.client.init({
            apiKey: apiKey,
            discoveryDocs: ['https://www.googleapis.com/discovery/v1/apis/youtube/v3/rest'],
        }).then(() => {
            gapiInited = true;
            tokenClient.requestAccessToken({ prompt: 'consent' });
        }).catch((err: any) => {
             console.error("Error initializing gapi client:", err);
        });
    };
    
    if (window.gapi && window.gapi.client) {
        gapiInited = true;
    }
    if (window.google && window.google.accounts) {
        gisInited = true;
    }
    
    if (gisInited && tokenClient) {
         tokenClient.requestAccessToken({ prompt: 'consent' });
         return;
    }

    tokenClient = window.google.accounts.oauth2.initTokenClient({
        client_id: clientId,
        scope: YOUTUBE_SCOPES,
        callback: callback,
    });
    gisInited = true;
    
    window.gapi.load('client', initGapiClient);
};

export const createPlaylist = async (title: string, description: string): Promise<YouTubePlaylistItem> => {
    const response = await window.gapi.client.youtube.playlists.insert({
        part: 'snippet,status',
        resource: {
            snippet: {
                title: title,
                description: description || "Playlist transferred from Spotify.",
            },
            status: {
                privacyStatus: 'private',
            },
        },
    });
    return response.result;
};

export const searchForTrack = async (query: string): Promise<string | null> => {
    const response = await window.gapi.client.youtube.search.list({
        part: 'snippet',
        q: `${query} official audio`,
        type: 'video',
        videoCategoryId: '10', // Music category
        maxResults: 5,
    });

    if (response.result.items && response.result.items.length > 0) {
        return response.result.items[0].id.videoId;
    }
    return null;
};

export const addTrackToPlaylist = async (playlistId: string, videoId: string): Promise<void> => {
    await window.gapi.client.youtube.playlistItems.insert({
        part: 'snippet',
        resource: {
            snippet: {
                playlistId: playlistId,
                resourceId: {
                    kind: 'youtube#video',
                    videoId: videoId,
                },
            },
        },
    });
};
