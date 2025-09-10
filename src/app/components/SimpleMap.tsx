"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L, { LatLngExpression } from "leaflet";
import { useEffect, useState } from "react";
import { Point } from "@/types/maps.types";
import { fetchData } from "@/utils/geocode.functions";
import { addresses } from "@/utils/addresses";

// Oprava defaultní ikony (jinak se marker nezobrazí správně)
const DefaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

export default function SimpleMap() {
  const [points, setPoints] = useState<Array<Point>>([]);

  useEffect(() => {
    const callAsyncFunction = async () => {
      const data = await fetchData(addresses);
      setPoints(data);
    };

    callAsyncFunction();
  }, []);

  return points.length > 0 ? (
    <MapContainer
      center={[points[0].lat, points[0].lon]}
      zoom={7}
      style={{ height: "500px", width: "100%", borderRadius: "12px" }}
      scrollWheelZoom
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {points.map((p, i) => (
        <Marker key={p.address} position={[p.lat, p.lon]}>
          <Popup>{p.displayName}</Popup>
        </Marker>
      ))}
    </MapContainer>
  ) : (
    "Loading..."
  );
}
