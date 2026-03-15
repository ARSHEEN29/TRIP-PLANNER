import React, { useEffect, useState } from 'react'
import { MapContainer as OSMContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

// Fix for default marker icons in Leaflet with React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Helper to update map bounds based on markers
const ChangeView = ({ bounds }) => {
  const map = useMap();
  useEffect(() => {
    if (bounds && bounds.length > 0) {
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [bounds, map]);
  return null;
}

const MapContainer = ({ itinerary }) => {
  const [markers, setMarkers] = useState([]);
  const [bounds, setBounds] = useState([]);

  useEffect(() => {
    if (!itinerary) return;

    const newMarkers = [];
    const newBounds = [];

    itinerary.days?.forEach(day => {
      day.activities?.forEach(activity => {
        if (activity.lat && activity.lng) {
          const position = [activity.lat, activity.lng];
          newMarkers.push({
            position,
            title: activity.place
          });
          newBounds.push(position);
        } else {
            // Mocking clusters around a default for demo if backend lacks lat/lng
            const position = [48.8566 + (Math.random() - 0.5) * 0.05, 2.3522 + (Math.random() - 0.5) * 0.05];
            newMarkers.push({
              position,
              title: activity.place
            });
            newBounds.push(position);
        }
      });
    });

    setMarkers(newMarkers);
    setBounds(newBounds);
  }, [itinerary]);

  const defaultCenter = [48.8566, 2.3522]; // Paris

  return (
    <div className="w-full h-full min-h-[400px] rounded-3xl overflow-hidden shadow-inner bg-slate-200 relative mb-8 z-0">
      <OSMContainer center={defaultCenter} zoom={13} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {markers.map((marker, idx) => (
          <Marker key={idx} position={marker.position}>
            <Popup>
              <div className="font-bold">{marker.title}</div>
            </Popup>
          </Marker>
        ))}
        {bounds.length > 0 && <ChangeView bounds={bounds} />}
      </OSMContainer>
    </div>
  )
}

export default MapContainer
