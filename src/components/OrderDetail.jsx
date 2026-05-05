import React from 'react';
import { Box, Typography, Stack, Divider, Chip, Paper, IconButton } from '@mui/material';
import { X, Clock, MapPin, Truck as TruckIcon, Maximize2 } from 'lucide-react';

const OrderDetail = ({ order, onClose }) => {
  if (!order) return null;

  return (
    <Box sx={{ p: 3, height: '100%', overflowY: 'auto' }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={4}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>Order #{order.id}</Typography>
          <Chip 
            label={order.status} 
            size="small" 
            sx={{ 
              mt: 1, 
              bgcolor: 'rgba(255, 179, 0, 0.1)', 
              color: '#FFB300', 
              fontWeight: 600,
              fontSize: '0.7rem'
            }} 
          />
        </Box>
        <IconButton onClick={onClose} sx={{ color: '#666' }}>
          <X size={20} />
        </IconButton>
      </Stack>

      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3, mb: 4 }}>
        <Box>
          <Typography variant="body2" color="textSecondary">Client</Typography>
          <Typography variant="body1" sx={{ fontWeight: 600 }}>{order.client}</Typography>
        </Box>
        <Box>
          <Typography variant="body2" color="textSecondary">Category</Typography>
          <Typography variant="body1" sx={{ fontWeight: 600 }}>{order.category}</Typography>
        </Box>
        <Box>
          <Typography variant="body2" color="textSecondary">ETA</Typography>
          <Typography variant="body1" sx={{ fontWeight: 600 }}>{order.eta}</Typography>
        </Box>
        <Box>
          <Typography variant="body2" color="textSecondary">Weight</Typography>
          <Typography variant="body1" sx={{ fontWeight: 600 }}>{order.weight}</Typography>
        </Box>
      </Box>

      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Route</Typography>
      <Paper sx={{ p: 2, bgcolor: '#111', borderRadius: '15px', mb: 4 }}>
        <Stack direction="row" spacing={2} alignItems="center" mb={2}>
          <Box sx={{ bgcolor: '#222', p: 1, borderRadius: '8px' }}>
            <Typography variant="caption" sx={{ fontWeight: 700 }}>DNE1253</Typography>
          </Box>
        </Stack>
        
        <Stack direction="row" spacing={2} alignItems="center">
          <Box sx={{ flex: 1 }}>
            <Stack direction="row" spacing={1} alignItems="center" mb={0.5}>
              <Box sx={{ width: 16, height: 16, border: '1px solid #444', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Typography sx={{ fontSize: '10px' }}>👤</Typography>
              </Box>
              <Typography variant="body2">{order.driver}</Typography>
            </Stack>
            <Stack direction="row" spacing={1} alignItems="center" mb={0.5}>
              <Box sx={{ width: 16, height: 16, border: '1px solid #444', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <TruckIcon size={10} />
              </Box>
              <Typography variant="body2">{order.truck}</Typography>
            </Stack>
            <Stack direction="row" spacing={1} alignItems="center">
              <Box sx={{ width: 16, height: 16, border: '1px solid #444', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <MapPin size={10} />
              </Box>
              <Typography variant="body2">{order.miles}</Typography>
            </Stack>
          </Box>
          <Box sx={{ width: 120 }}>
            <img src="/truck.png" alt="truck" style={{ width: '100%', filter: 'drop-shadow(0 10px 10px rgba(0,0,0,0.5))' }} />
          </Box>
        </Stack>
      </Paper>

      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Delivery Address</Typography>
      <Stack spacing={1} sx={{ mb: 4 }}>
        {order.deliveryAddress.map((addr, idx) => (
          <Stack key={idx} direction="row" spacing={2} alignItems="center">
            <Box sx={{ 
              width: 8, 
              height: 8, 
              borderRadius: '50%', 
              border: '2px solid',
              borderColor: idx === 0 ? '#666' : '#E91E63'
            }} />
            <Typography variant="body2">{addr}</Typography>
          </Stack>
        ))}
      </Stack>

      <Paper sx={{ 
        position: 'relative', 
        height: 180, 
        bgcolor: '#111', 
        borderRadius: '20px', 
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <IconButton sx={{ position: 'absolute', top: 10, right: 10, bgcolor: 'rgba(0,0,0,0.5)' }}>
          <Maximize2 size={16} />
        </IconButton>
        <Box sx={{ textAlign: 'center' }}>
          <Box sx={{ width: 40, height: 40, bgcolor: 'white', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', mb: 1 }}>
            <MapPin color="black" size={20} />
          </Box>
          <Typography variant="caption" display="block">{order.deliveryAddress[1]}</Typography>
        </Box>
      </Paper>
    </Box>
  );
};

export default OrderDetail;
