import React, { useState } from 'react';
import { Box, Container, Grid, ThemeProvider, CssBaseline } from '@mui/material';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import OrderList from './components/OrderList';
import OrderDetail from './components/OrderDetail';
import MapView from './components/MapView';
import theme from './theme';
import ordersData from './data/orders.json';
import { Menu } from 'lucide-react';
import { IconButton, Drawer } from '@mui/material';

function App() {
  const [selectedOrder, setSelectedOrder] = useState(ordersData[0]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', bgcolor: 'black', minHeight: '100vh' }}>
        <Sidebar />
        
        {/* Mobile Menu Button */}
        <Box sx={{ display: { xs: 'block', md: 'none' }, position: 'fixed', top: 16, left: 16, zIndex: 2000 }}>
          <IconButton onClick={() => setDrawerOpen(true)} sx={{ bgcolor: '#111', color: 'white' }}>
            <Menu size={24} />
          </IconButton>
        </Box>

        <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} sx={{ '& .MuiDrawer-paper': { bgcolor: 'black', borderRight: '1px solid #222' } }}>
          <Box sx={{ width: 80, height: '100%' }} onClick={() => setDrawerOpen(false)}>
            <Sidebar sx={{ position: 'static', display: 'flex' }} />
          </Box>
        </Drawer>
        
        <Box 
          component="main" 
          sx={{ 
            flexGrow: 1, 
            ml: { md: '72px' }, 
            p: { xs: 2, md: 4 },
            width: { md: `calc(100% - 72px)` }
          }}
        >
          <Header />
          
          <Box 
            sx={{ 
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              gap: 3,
              height: 'calc(100vh - 180px)',
              width: '100%',
              overflow: 'hidden'
            }}
          >
            {/* Left Column: Orders List */}
            <Box sx={{ width: { xs: '100%', md: '25%' }, height: '100%', overflowY: 'auto' }}>
              <OrderList 
                orders={ordersData} 
                selectedId={selectedOrder?.id} 
                onSelect={setSelectedOrder} 
              />
            </Box>

            {/* Middle Column: Order Detail */}
            <Box sx={{ width: { xs: '100%', md: '33.33%' }, height: '100%', overflowY: 'auto' }}>
              <Box 
                sx={{ 
                  bgcolor: '#0A0A0A', 
                  borderRadius: '24px', 
                  height: '100%',
                  border: '1px solid #222'
                }}
              >
                <OrderDetail 
                  order={selectedOrder} 
                  onClose={() => setSelectedOrder(null)} 
                />
              </Box>
            </Box>

            {/* Right Column: Map View */}
            <Box sx={{ flex: 1, minWidth: 0, height: '100%' }}>
              <Box 
                sx={{ 
                  height: '100%',
                  width: '100%',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  border: '1px solid #222'
                }}
              >
                <MapView orders={ordersData} selectedOrder={selectedOrder} />
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
