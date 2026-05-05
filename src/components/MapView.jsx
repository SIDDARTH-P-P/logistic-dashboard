import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Box, Typography, Paper, Stack, IconButton } from '@mui/material';
import { Maximize2, Plus, Minus } from 'lucide-react';

// Fix Leaflet marker icon issue for default markers if needed
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

// Custom component to handle map resizing and centering
const MapController = ({ center }) => {
  const map = useMap();
  React.useEffect(() => {
    if (center) {
      map.setView(center, map.getZoom(), { animate: true });
    }
    // Force a resize check
    setTimeout(() => {
      map.invalidateSize();
    }, 400);
  }, [center, map]);
  return null;
};

const MapView = ({ orders, selectedOrder }) => {
  const center = [40.7128, -74.0060]; // NY Center
  
  // Custom Icon like the image: Grey/White circle with a box icon
  const createOrderIcon = (isSelected) => L.divIcon({
    className: 'order-icon',
    html: `
      <div style="
        background-color: ${isSelected ? '#E91E63' : '#1a1a1a'};
        width: 32px;
        height: 32px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 15px rgba(0,0,0,0.4);
        border: 2px solid ${isSelected ? '#fff' : '#444'};
        transition: all 0.3s ease;
      ">
        <img src="https://img.icons8.com/ios-filled/50/${isSelected ? 'ffffff' : 'aaaaaa'}/box.png" width="16" />
      </div>
      ${isSelected ? '' : '<div style="position: absolute; bottom: -8px; left: 50%; transform: translateX(-50%); width: 4px; height: 4px; background: white; border-radius: 50%;"></div>'}
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16]
  });

  const truckIcon = L.divIcon({
    className: 'truck-icon',
    html: `
      <div style="
        background-color: #E91E63;
        width: 44px;
        height: 44px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 0 20px rgba(233, 30, 99, 0.6);
        border: 2px solid white;
      ">
        <img src="https://img.icons8.com/ios-filled/50/ffffff/delivery-truck.png" width="24" />
      </div>
    `,
    iconSize: [44, 44],
    iconAnchor: [22, 22]
  });

  return (
    <Box sx={{ height: '100%', width: '100%', position: 'relative', borderRadius: '24px', overflow: 'hidden', border: '2px solid blue' }}>
      <Typography sx={{ position: 'absolute', top: 20, left: 20, zIndex: 9999, color: 'white', bgcolor: 'red', p: 1 }}>MAP RENDER TEST</Typography>
      <MapContainer 
        center={center} 
        zoom={12} 
        scrollWheelZoom={false} 
        style={{ height: '100%', width: '100%', background: '#0a0a0a' }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        
        <MapController center={selectedOrder?.coordinates} />

        {orders.map((order) => {
          const isSelected = order.id === selectedOrder?.id;
          return (
            <Marker 
              key={order.id} 
              position={order.coordinates} 
              icon={createOrderIcon(isSelected)}
            >
              <Popup className="custom-map-popup">
                <Box sx={{ p: 0.5 }}>
                  <Typography variant="body2" sx={{ fontWeight: 800 }}>#{order.id}</Typography>
                  <Typography variant="caption" sx={{ color: '#666' }}>{order.company}</Typography>
                </Box>
              </Popup>
            </Marker>
          );
        })}

        {selectedOrder && (
          <>
            {/* Pink Glowing Polyline */}
            <Polyline 
              positions={[[40.7128, -74.0060], selectedOrder.coordinates]} 
              pathOptions={{ color: '#E91E63', weight: 8, opacity: 0.2 }} 
            />
            <Polyline 
              positions={[[40.7128, -74.0060], selectedOrder.coordinates]} 
              pathOptions={{ color: '#E91E63', weight: 3, lineCap: 'round' }} 
            />
            
            {/* Animated Truck Position (Simplified as Hub start) */}
            <Marker position={[40.7128, -74.0060]} icon={truckIcon} />
          </>
        )}
      </MapContainer>

      {/* Map Controls */}
      <Stack 
        spacing={1.5} 
        sx={{ 
          position: 'absolute', 
          bottom: 24, 
          right: 24, 
          zIndex: 1000 
        }}
      >
        <Paper 
          sx={{ 
            p: 0.5, 
            borderRadius: '16px', 
            bgcolor: 'rgba(255, 255, 255, 0.95)', 
            backdropFilter: 'blur(10px)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
          }}
        >
          <Stack>
            <IconButton size="small" sx={{ color: 'black' }}><Plus size={18} /></IconButton>
            <Box sx={{ height: 1, bgcolor: '#eee', mx: 1 }} />
            <IconButton size="small" sx={{ color: 'black' }}><Minus size={18} /></IconButton>
          </Stack>
        </Paper>
        <Paper 
          sx={{ 
            p: 1, 
            borderRadius: '16px', 
            bgcolor: 'rgba(255, 255, 255, 0.95)', 
            backdropFilter: 'blur(10px)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
          }}
        >
          <IconButton size="small" sx={{ color: 'black' }}><Maximize2 size={18} /></IconButton>
        </Paper>
      </Stack>

      {/* Selected Order Floating Card - Exact match with image */}
      {selectedOrder && (
        <Box sx={{ position: 'absolute', top: 180, right: 100, zIndex: 1000 }}>
          <Paper 
            elevation={8}
            sx={{ 
              p: 1.5, 
              borderRadius: '40px', 
              bgcolor: 'white', 
              color: 'black',
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              minWidth: 220,
              boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
              animation: 'slideIn 0.4s cubic-bezier(0.17, 0.67, 0.83, 0.67)'
            }}
          >
            <Box sx={{ 
              width: 44, 
              height: 44, 
              bgcolor: '#FCE4EC', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              boxShadow: 'inset 0 2px 5px rgba(233, 30, 99, 0.2)'
            }}>
              <img src="https://img.icons8.com/ios-filled/50/E91E63/box.png" width="22" alt="pkg" />
            </Box>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 900, fontSize: '0.9rem', lineHeight: 1.1 }}>
                #{selectedOrder.id}
              </Typography>
              <Typography variant="caption" sx={{ color: '#666', fontSize: '0.75rem', fontWeight: 600 }}>
                {selectedOrder.category} • {selectedOrder.weight}
              </Typography>
            </Box>
          </Paper>
        </Box>
      )}

      <style>{`
        .leaflet-container {
          filter: none !important;
        }
        .custom-map-popup .leaflet-popup-content-wrapper {
          border-radius: 12px;
          background: white;
          color: black;
          box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        }
        .custom-map-popup .leaflet-popup-tip {
          background: white;
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </Box>
  );
};

export default MapView;
