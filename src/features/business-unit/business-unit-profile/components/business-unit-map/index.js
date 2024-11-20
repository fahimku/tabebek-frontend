import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default Leaflet marker icon
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const defaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = defaultIcon;

// Custom Component to Handle Map Clicks
const LocationMarker = ({ setValue, position, setPosition }) => {
  useMapEvents({
    click: async (event) => {
      const { lat, lng } = event.latlng;
      setPosition([lat, lng]);

      // Fetch the address using a geocoding service (OpenCage, Google Maps API, etc.)
      try {
        const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`);
        const data = await response.json();
        const address = data.display_name || 'Unknown location';
        setValue('address', address);
      } catch (error) {
        console.error('Error fetching address:', error);
        setValue('Failed to fetch address.');
      }
    },
  });

  return position === null ? null : (
    <Marker position={position}>
      <Popup>You are here!</Popup>
    </Marker>
  );
};

const BusinessUnitMap = ({ setValue }) => {
  const [position, setPosition] = useState(null);
  useEffect(() => {
    // Get user's current location
    navigator.geolocation.getCurrentPosition(
      (location) => {
        const { latitude, longitude } = location.coords;
        setPosition([latitude, longitude]);
      },
      (error) => {
        console.error('Error getting location:', error);
      }
    );
  }, []);
  return (
    <div style={{ width: '100%', height: '20rem' }}>
      <MapContainer center={position || [0, 0]} zoom={position ? 13 : 2} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        <LocationMarker setValue={setValue} position={position} setPosition={setPosition} />
      </MapContainer>
    </div>
  );
};

export default BusinessUnitMap;

// import React, { useEffect, useState } from 'react';
// import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
// import 'leaflet/dist/leaflet.css';
// import L from 'leaflet';

// // Fix for default marker icon issue in Leaflet
// import icon from 'leaflet/dist/images/marker-icon.png';
// import iconShadow from 'leaflet/dist/images/marker-shadow.png';
// import { Box } from '@mui/material';

// const defaultIcon = L.icon({
//   iconUrl: icon,
//   shadowUrl: iconShadow,
//   iconAnchor: [12, 41],
// });
// L.Marker.prototype.options.icon = defaultIcon;

// const BusinessUnitMap = () => {
//   const [position, setPosition] = useState(null);

//   useEffect(() => {
//     // Get user's current location
//     navigator.geolocation.getCurrentPosition(
//       (location) => {
//         const { latitude, longitude } = location.coords;
//         setPosition([latitude, longitude]);
//       },
//       (error) => {
//         console.error('Error getting location:', error);
//       }
//     );
//   }, []);

//   return (
//     <Box
//       sx={{
//         height: '20rem',
//       }}
//     >
//       <MapContainer center={position || [0, 0]} zoom={position ? 13 : 2} style={{ height: '100%', width: '100%' }}>
//         <TileLayer
//           url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//           attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
//         />
//         {position && (
//           <Marker position={position}>
//             <Popup>You are here!</Popup>
//           </Marker>
//         )}
//       </MapContainer>
//     </Box>
//   );
// };

// export default BusinessUnitMap;
