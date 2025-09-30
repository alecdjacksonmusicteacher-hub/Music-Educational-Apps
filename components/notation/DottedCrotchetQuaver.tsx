
import React from 'react';

export const DottedCrotchetQuaver: React.FC<{ className?: string }> = ({ className }) => (
    <div className={className} style={{ width: '80px' }}>
        <svg viewBox="0 0 80 100" fill="currentColor">
            {/* Dotted Crotchet */}
            <ellipse cx="20" cy="90" rx="12" ry="8"/>
            <rect x="31" y="20" width="4" height="70" />
            <circle cx="42" cy="90" r="4" />

            {/* Quaver */}
            <ellipse cx="65" cy="90" rx="10" ry="7"/>
            <rect x="74" y="20" width="4" height="70" />

            {/* Beam */}
            <path d="M 33 20 L 76 20 L 76 27 L 33 27 Z" />
        </svg>
    </div>
);
