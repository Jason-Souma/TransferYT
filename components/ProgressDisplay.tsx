
import React from 'react';
import { ProcessedTrack, TransferStatus } from '../types';

interface ProgressDisplayProps {
    status: TransferStatus;
    processedTracks: ProcessedTrack[];
}

const StatusIcon: React.FC<{ status: ProcessedTrack['status'] }> = ({ status }) => {
    switch (status) {
        case 'added':
            return <span className="text-green-400" title="Added">✓</span>;
        case 'skipped':
            return <span className="text-yellow-400" title="Skipped">↷</span>;
        case 'error':
            return <span className="text-red-400" title="Error">✗</span>;
        case 'pending':
        default:
            return <span className="text-gray-500 animate-pulse" title="Pending">…</span>;
    }
};

export const ProgressDisplay: React.FC<ProgressDisplayProps> = ({ status, processedTracks }) => {
    const totalTracks = processedTracks.length;
    const doneTracks = processedTracks.filter(t => t.status === 'added' || t.status === 'skipped' || t.status === 'error').length;
    const progress = totalTracks > 0 ? (doneTracks / totalTracks) * 100 : 0;

    return (
        <div className="w-full space-y-4">
            <div className="text-center">
                <h3 className="text-lg font-semibold text-gray-300">{status}</h3>
                {status === TransferStatus.Processing && (
                     <p className="text-sm text-gray-400">{doneTracks} / {totalTracks} tracks processed</p>
                )}
            </div>
            
            <div className="w-full bg-gray-700 rounded-full h-2.5">
                <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${progress}%`, transition: 'width 0.5s ease-in-out' }}></div>
            </div>

            <div className="max-h-60 overflow-y-auto bg-gray-900/50 p-2 rounded-md space-y-2">
                {processedTracks.map((item, index) => (
                    <div key={`${item.track.track.id}-${index}`} className="flex items-center justify-between p-2 bg-gray-700/50 rounded">
                        <div className="flex items-center truncate">
                             <img src={item.track.track.album.images[2]?.url || ''} alt={item.track.track.album.name} className="w-10 h-10 rounded mr-3" />
                             <div className="truncate">
                                 <p className="font-semibold truncate text-gray-200">{item.track.track.name}</p>
                                 <p className="text-sm text-gray-400 truncate">{item.track.track.artists[0]?.name}</p>
                             </div>
                        </div>
                        <div className="text-2xl font-bold ml-4">
                            <StatusIcon status={item.status} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
