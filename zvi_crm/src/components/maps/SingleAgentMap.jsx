import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// 🔥 Camera follow helper
function RecenterMap({ position }) {
  const map = useMap();

  useEffect(() => {
    map.setView(position, map.getZoom(), { animate: true });
  }, [position]);

  return null;
}

// Smooth moving marker
function SmoothMarker({ position }) {
  const markerRef = useRef(null);

  useEffect(() => {
    if (markerRef.current) {
      markerRef.current.setLatLng(position);
    }
  }, [position]);

  return <Marker ref={markerRef} position={position} />;
}

export default function SingleAgentMap({ points }) {
  if (!points.length) return <p>No location data</p>;

  const last = points[points.length - 1];
  const path = points.map((p) => [p.latitude, p.longitude]);

  return (
    <MapContainer
      center={[last.latitude, last.longitude]}
      zoom={15}
      style={{ height: "500px", width: "100%" }}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* 🔥 camera follows agent */}
      <RecenterMap position={[last.latitude, last.longitude]} />

      {/* smooth marker */}
      <SmoothMarker position={[last.latitude, last.longitude]} />

      {/* path */}
      {path.length > 1 && <Polyline positions={path} />}
    </MapContainer>
  );
}
