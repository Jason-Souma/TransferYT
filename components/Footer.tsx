
import React from 'react';

export const Footer: React.FC = () => (
    <footer className="text-center p-4 mt-8 text-gray-600 text-sm">
        <p>&copy; {new Date().getFullYear()} Playlist Sync. All rights reserved.</p>
    </footer>
);
