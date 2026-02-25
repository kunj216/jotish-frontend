import { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useLocation, useNavigate } from "react-router-dom";
import L from "leaflet";

// Fix leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

const cityCoordinates = {
  Edinburgh: [55.9533, -3.1883],
  Tokyo: [35.6762, 139.6503],
  "San Francisco": [37.7749, -122.4194],
  "New York": [40.7128, -74.006],
  London: [51.5072, -0.1276],
  Singapore: [1.3521, 103.8198],
  Sidney: [-33.8688, 151.2093],
};

export default function MapPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const employees = state || [];

  const [selectedCity, setSelectedCity] = useState(null);

  const cityGroups = {};
  employees.forEach((emp) => {
    cityGroups[emp.city] = cityGroups[emp.city] || [];
    cityGroups[emp.city].push(emp);
  });

  const handleLogout = () => {
    localStorage.removeItem("isAuth");
    navigate("/");
  };

  return (
    <div className="h-screen bg-[#FFF8DC] flex flex-col overflow-hidden">
      {/* NAVBAR */}
      <div className="flex justify-between items-center px-8 py-4 bg-yellow-400 shadow-md">
        <h1 className="text-xl font-semibold text-black">
          Employee Location Dashboard
        </h1>

        <div className="flex gap-4">
          <button
            onClick={() => navigate("/list")}
            className="border-2 border-gray-700 bg-white px-4 py-2 rounded-lg shadow hover:bg-gray-100 transition"
          >
            List
          </button>

          <button
            onClick={() => navigate("/graph", { state })}
            className="border-2 border-gray-700 bg-white px-4 py-2 rounded-lg shadow hover:bg-gray-100 transition"
          >
            Bar Graph
          </button>

          <button
            onClick={handleLogout}
            className="border-2 border-[#800000] bg-red-500 text-white px-4 py-2 rounded-lg shadow hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* CONTENT SECTION */}
      <div className="flex flex-1 p-6 gap-6 overflow-hidden">
        {/* MAP CONTAINER */}
        <div className="w-[60%] bg-white rounded-2xl shadow-lg overflow-hidden h-full">
          <MapContainer center={[20, 0]} zoom={2} className="h-full w-full">
            <TileLayer
              attribution="© OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {Object.keys(cityGroups).map((city, index) => {
              const coords = cityCoordinates[city];
              if (!coords) return null;

              return (
                <Marker
                  key={index}
                  position={coords}
                  eventHandlers={{
                    click: () => setSelectedCity(city),
                  }}
                >
                  <Popup>
                    <strong>{city}</strong>
                    <br />
                    {cityGroups[city].length} Employees
                  </Popup>
                </Marker>
              );
            })}
          </MapContainer>
        </div>

        {/* RIGHT PANEL */}
        <div className="w-[40%] bg-white rounded-2xl shadow-lg flex flex-col h-full">
          {!selectedCity ? (
            <div className="flex items-center justify-center h-full text-gray-600">
              <div className="text-center">
                <h2 className="text-2xl font-semibold mb-4">Select a City</h2>
                <p>Click on a marker to view employees.</p>
              </div>
            </div>
          ) : (
            <>
              {/* Fixed Header */}
              <div className="p-6 border-b border-yellow-200">
                <h2 className="text-3xl font-bold text-yellow-600">
                  {selectedCity}
                </h2>
              </div>

              {/* Scrollable Employee Section */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cityGroups[selectedCity].map((emp, idx) => (
                  <div
                    key={idx}
                    className="border border-yellow-200 p-4 rounded-xl hover:shadow-md transition"
                  >
                    <h3 className="font-semibold text-lg">{emp.name}</h3>
                    <p className="text-sm text-gray-600">{emp.position}</p>
                    <p className="text-sm font-medium text-yellow-600">
                      {emp.salary}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
