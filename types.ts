
export interface SpotifyTrack {
    track: {
        id: string;
        name: string;
        artists: { name: string }[];
        album: {
            name: string;
            images: { url: string }[];
        };
        external_urls: {
            spotify: string;
        }
    };
}

export interface SpotifyPlaylist {
    id: string;
    name: string;
    description: string;
    images: { url: string }[];
    tracks: {
        items: SpotifyTrack[];
        next: string | null;
    };
}

export interface YouTubePlaylistItem {
    id: string;
    snippet: {
        title: string;
        description: string;
    };
}

export enum TransferStatus {
    Idle = 'Idle',
    Fetching = 'Fetching Spotify playlist...',
    CreatingPlaylist = 'Creating YouTube playlist...',
    Processing = 'Processing tracks...',
    Completed = 'Completed',
    Error = 'Error'
}

export interface ProcessedTrack {
    track: SpotifyTrack;
    status: 'pending' | 'searching' | 'added' | 'skipped' | 'error';
    youtubeVideoId: string | null;
}
