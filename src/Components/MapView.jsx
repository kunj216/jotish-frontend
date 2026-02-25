import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

// Fix default marker icon issue in Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

// Hardcoded coordinates for known cities
const cityCoordinates = {
  Edinburgh: [55.9533, -3.1883],
  Tokyo: [35.6762, 139.6503],
  "San Francisco": [37.7749, -122.4194],
  "New York": [40.7128, -74.006],
  London: [51.5072, -0.1276],
  Singapore: [1.3521, 103.8198],
  Sidney: [-33.8688, 151.2093],
};

export default function MapView({ data }) {
  if (!data || data.length === 0) return null;

  // Count employees per city
  const cityCount = {};

  data.forEach((item) => {
    cityCount[item.city] = (cityCount[item.city] || 0) + 1;
  });

  const uniqueCities = Object.keys(cityCount);

  return (
    <div className="h-[500px] rounded-xl overflow-hidden">
      <MapContainer
        center={[20, 0]}
        zoom={2}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='© OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {uniqueCities.map((city, index) => {
          const coords = cityCoordinates[city];
          if (!coords) return null;

          return (
            <Marker key={index} position={coords}>
              <Popup>
                <strong>{city}</strong>
                <br />
                Employees: {cityCount[city]}
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}