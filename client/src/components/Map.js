import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import axios from 'axios';

// Component cập nhật vị trí trên bản đồ khi payload thay đổi
const ChangeView = ({ center }) => {
    const map = useMap();
    useEffect(() => {
        map.setView(center, 13); // Zoom đến vị trí mới
    }, [center]);
    return null;
};

const MapComponent = ({ payload }) => {
    const [position, setPosition] = useState([14.0583, 108.2772]); // Mặc định Việt Nam

    useEffect(() => {
        if (payload.district && payload.province) {
            const address = `${payload.district}, ${payload.province}, Vietnam`;
            const fetchCoordinates = async () => {
                try {
                    const response = await axios.get(`https://nominatim.openstreetmap.org/search`, {
                        params: { q: address, format: 'json', limit: 1 }
                    });
                    if (response.data.length > 0) {
                        const { lat, lon } = response.data[0];
                        setPosition([parseFloat(lat), parseFloat(lon)]);
                    }
                } catch (error) {
                    console.error('Lỗi khi lấy tọa độ:', error);
                }
            };
            fetchCoordinates();
        }
    }, [payload.district, payload.province]);

    return (
        <MapContainer center={position} zoom={12} style={{ height: "400px", width: "100%" }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <ChangeView center={position} />
            <Marker position={position}>
                <Popup>{`${payload.district}, ${payload.province}` || "Vị trí đã chọn"}</Popup>
            </Marker>
        </MapContainer>
    );
};

export default MapComponent;
