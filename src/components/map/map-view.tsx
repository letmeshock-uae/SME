'use client';

import dynamic from 'next/dynamic';
import React from 'react';
import { Branch, Competitor } from '@/lib/data';

// Dynamic import to avoid SSR issues with Leaflet
const MapContainer = dynamic(
    () => import('react-leaflet').then((mod) => mod.MapContainer),
    { ssr: false }
);
const TileLayer = dynamic(
    () => import('react-leaflet').then((mod) => mod.TileLayer),
    { ssr: false }
);
const Marker = dynamic(
    () => import('react-leaflet').then((mod) => mod.Marker),
    { ssr: false }
);
const Popup = dynamic(
    () => import('react-leaflet').then((mod) => mod.Popup),
    { ssr: false }
);
const Circle = dynamic(
    () => import('react-leaflet').then((mod) => mod.Circle),
    { ssr: false }
);

interface MapViewProps {
    branches: Branch[];
    competitors?: Competitor[];
    showCompetitors?: boolean;
    showHeatmap?: boolean;
    selectedBranchId?: string;
    onBranchSelect?: (branchId: string) => void;
    center?: [number, number];
    zoom?: number;
}

export function MapView({
    branches,
    competitors = [],
    showCompetitors = false,
    selectedBranchId,
    onBranchSelect,
    center = [24.7136, 46.6753],
    zoom = 12,
}: MapViewProps) {
    const [isClient, setIsClient] = React.useState(false);

    React.useEffect(() => {
        setIsClient(true);
    }, []);

    if (!isClient) {
        return (
            <div className="w-full h-full bg-gradient-to-br from-blue-100 to-blue-200 animate-pulse rounded-2xl flex items-center justify-center">
                <div className="text-muted-foreground">Loading map...</div>
            </div>
        );
    }

    return (
        <div className="w-full h-full rounded-2xl overflow-hidden">
            <MapContainer
                center={center}
                zoom={zoom}
                style={{ height: '100%', width: '100%' }}
                zoomControl={false}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                />

                {/* Branch markers */}
                {branches.map((branch) => (
                    <React.Fragment key={branch.id}>
                        <Marker
                            position={branch.coordinates}
                            eventHandlers={{
                                click: () => onBranchSelect?.(branch.id),
                            }}
                        >
                            <Popup>
                                <div className="p-2">
                                    <h3 className="font-semibold text-sm">{branch.name}</h3>
                                    <p className="text-xs text-gray-600 mt-1">{branch.address}</p>
                                    <div className="flex items-center gap-1 mt-2">
                                        <span className="text-yellow-500">★</span>
                                        <span className="text-xs font-medium">{branch.rating}</span>
                                        <span className="text-xs text-gray-500">({branch.reviewCount} reviews)</span>
                                    </div>
                                </div>
                            </Popup>
                        </Marker>

                        {/* Highlight circle for selected branch */}
                        {selectedBranchId === branch.id && (
                            <Circle
                                center={branch.coordinates}
                                radius={300}
                                pathOptions={{
                                    color: '#007AFF',
                                    fillColor: '#007AFF',
                                    fillOpacity: 0.1,
                                    weight: 2,
                                }}
                            />
                        )}
                    </React.Fragment>
                ))}

                {/* Competitor markers */}
                {showCompetitors &&
                    competitors.map((competitor) => (
                        <Marker key={competitor.id} position={competitor.coordinates}>
                            <Popup>
                                <div className="p-2">
                                    <h3 className="font-semibold text-sm">{competitor.name}</h3>
                                    <div className="flex items-center gap-1 mt-1">
                                        <span className="text-yellow-500">★</span>
                                        <span className="text-xs font-medium">{competitor.rating}</span>
                                    </div>
                                    <p className="text-xs text-gray-500 mt-1">
                                        {competitor.distance} km away
                                    </p>
                                </div>
                            </Popup>
                        </Marker>
                    ))}
            </MapContainer>
        </div>
    );
}
