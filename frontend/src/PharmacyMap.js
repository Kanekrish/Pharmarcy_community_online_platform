// src/PharmacyMap.js
import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import axios from "axios";

// Optional: default marker icon fix for Leaflet in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require("leaflet/dist/images/marker-icon-2x.png"),
  iconUrl: require("leaflet/dist/images/marker-icon.png"),
  shadowUrl: require("leaflet/dist/images/marker-shadow.png"),
});

function PharmacyMap({ user }) {
  const [pharmacies, setPharmacies] = useState([]);

  useEffect(() => {
    const fetchPharmacies = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/user/pharmacies"); // Make sure backend endpoint exists
        setPharmacies(res.data);
      } catch (err) {
        console.error("Failed to fetch pharmacies:", err);
        alert("Failed to load pharmacies");
      }
    };
    fetchPharmacies();
  }, []);

  return (
    <div style={{ height: "80vh", width: "100%" }}>
      <MapContainer center={[0, 0]} zoom={2} scrollWheelZoom={true} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a> contributors"
        />
        {pharmacies.map((pharmacy) => (
          <Marker
            key={pharmacy.id}
            position={[pharmacy.latitude, pharmacy.longitude]}
          >
            <Popup>
              <h3>{pharmacy.pharmacy_name}</h3>
              <p><strong>Location:</strong> {pharmacy.location}</p>
              <p><strong>Available Products:</strong></p>
              <ul>
                {pharmacy.products.map((p) => (
                  <li key={p.id}>
                    {p.name} - ${p.price} ({p.stock_quantity} in stock)
                    <button
                      style={{ marginLeft: "10px", padding: "4px 8px" }}
                      onClick={() => alert(`Order placed for ${p.name} from ${pharmacy.pharmacy_name}`)}
                    >
                      Order
                    </button>
                  </li>
                ))}
              </ul>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default PharmacyMap;
