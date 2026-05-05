import React from 'react';
import { Box, Typography, Paper, Chip, Stack, TextField, InputAdornment } from '@mui/material';
import { Search, Clock, Truck, CheckCircle2 } from 'lucide-react';

const StatusChip = ({ status }) => {
  const configs = {
    'Awaiting': { color: '#FFB300', bg: 'rgba(255, 179, 0, 0.1)', icon: <Clock size={12} /> },
    'In Transit': { color: '#E91E63', bg: 'rgba(233, 30, 99, 0.1)', icon: <Truck size={12} /> },
    'Delivered': { color: '#4CAF50', bg: 'rgba(76, 175, 80, 0.1)', icon: <CheckCircle2 size={12} /> },
  };

  const config = configs[status] || configs['Awaiting'];

  return (
    <Chip 
      icon={React.cloneElement(config.icon, { color: config.color })}
      label={status} 
      size="small"
      sx={{ 
        height: 24,
        bgcolor: config.bg, 
        color: config.color,
        fontWeight: 600,
        fontSize: '0.65rem',
        borderRadius: '6px',
        '& .MuiChip-icon': { marginLeft: '8px' }
      }} 
    />
  );
};

const OrderList = ({ orders, selectedId, onSelect }) => {
  return (
    <Box sx={{ height: 'calc(100vh - 200px)', overflowY: 'auto', pr: 1 }}>
      <TextField
        fullWidth
        size="small"
        placeholder="Search orders..."
        sx={{
          mb: 3,
          '& .MuiOutlinedInput-root': {
            borderRadius: '12px',
            bgcolor: '#111',
            '& fieldset': { border: 'none' }
          }
        }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <Search size={18} color="#666" />
              </InputAdornment>
            ),
          },
        }}
      />

      <Stack spacing={2}>
        {orders.map((order) => (
          <Paper
            key={order.id}
            onClick={() => onSelect(order)}
            elevation={0}
            className={selectedId === order.id ? 'order-card-selected' : ''}
            sx={{
              p: 2.5,
              cursor: 'pointer',
              bgcolor: '#111',
              borderRadius: '20px',
              border: '1px solid transparent',
              '&:hover': { bgcolor: '#181818' },
              transition: 'all 0.2s'
            }}
          >
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1.5}>
              <Typography variant="h6" sx={{ fontSize: '1.1rem', fontWeight: 700 }}>
                #{order.id}
              </Typography>
              <StatusChip status={order.status} />
            </Stack>
            
            <Typography variant="body2" sx={{ mb: 0.5 }}>{order.location}</Typography>
            <Typography variant="body2" sx={{ color: '#555', mb: 2 }}>{order.company}</Typography>
            
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#888' }}>
                {order.weight}
              </Typography>
              <Typography variant="body2" sx={{ color: '#888' }}>
                {order.date}
              </Typography>
            </Stack>
          </Paper>
        ))}
      </Stack>
    </Box>
  );
};

export default OrderList;
