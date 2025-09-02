import React, {useState, useEffect} from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function LocationTracker(){

    const [location, setLocation] = useState({latitude: null, longitude: null});
    const [error, setError] = useState(null);

    useEffect(() => {
        if(!navigator.geolocation){
            setError("Geolocation is not supported by your browser!!");
            return;
        };

        const handleSuccess = (position) => {
            setLocation({
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
            });
        };

        const handleError = (error) => {
            switch(error.code) {
                case error.PERMISSION_DENIED:
                    setError("User denied the request of the geolocation.");
                    break;
                case error.POSITION_UNAVAILABLE:
                    setError("Location information is not available");
                    break;
                case error.TIMEOUT:
                    setError("The request to get the user location timed out.");
                    break;
                default:
                    setError("Unknown error occured.");
                    break;
            }
        };

        const watchId = navigator.geolocation.watchPosition(
            handleSuccess,
            handleError
        );

        return () => navigator.geolocation.clearWatch(watchId);
    }, []);

    return (
        <div>
            <h2>User location tracker</h2>
            {error ? (
                <p style={{color: "red"}}>{error}</p>
            ) : location.latitude ? (
                <MapContainer
                  center={[location.latitude, location.longitude]}
                  zoom={13}
                  style={{ height: "600px", width: "100%" }}
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  />
                  <Marker position={[location.latitude, location.longitude]}>
                    <Popup>Your Location</Popup>
                  </Marker>
                </MapContainer>
              ) : (
                <p>Fetching Location.....</p>
            )}
        </div>
    )
}

export default LocationTracker