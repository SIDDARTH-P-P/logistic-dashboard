import React from 'react';
import { Box, IconButton, Avatar, Tooltip } from '@mui/material';
import { 
  Search, 
  MessageSquare, 
  LayoutDashboard, 
  Truck, 
  Users, 
  FileText, 
  Settings, 
  BarChart3,
  Bell
} from 'lucide-react';

const Sidebar = ({ sx = {} }) => {
  const icons = [
    { icon: <Search size={20} />, label: 'Search' },
    { icon: <MessageSquare size={20} />, label: 'Messages' },
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', active: true },
    { icon: <Truck size={20} />, label: 'Fleet' },
    { icon: <Users size={20} />, label: 'Users' },
    { icon: <FileText size={20} />, label: 'Documents' },
    { icon: <Settings size={20} />, label: 'Settings' },
    { icon: <BarChart3 size={20} />, label: 'Analytics' },
  ];

  return (
    <Box
      sx={{
        width: 72,
        height: '100vh',
        backgroundColor: '#000',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        py: 3,
        borderRight: '1px solid #222',
        position: 'fixed',
        left: 0,
        top: 0,
        zIndex: 1000,
        display: { xs: 'none', md: 'flex' },
        ...sx
      }}
    >
      <Box sx={{ mb: 4 }}>
        <Box 
          sx={{ 
            width: 40, 
            height: 40, 
            bgcolor: 'white', 
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <img src="https://img.icons8.com/ios-filled/50/000000/paper-plane.png" width="24" alt="logo" />
        </Box>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, flex: 1 }}>
        {icons.map((item, index) => (
          <Tooltip key={index} title={item.label} placement="right">
            <IconButton
              sx={{
                color: item.active ? '#E91E63' : '#666',
                '&:hover': { color: 'white' },
                transition: 'all 0.2s'
              }}
            >
              {item.icon}
            </IconButton>
          </Tooltip>
        ))}
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'center' }}>
        <IconButton sx={{ color: '#666' }}>
          <Bell size={20} />
        </IconButton>
        <Avatar 
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop" 
          sx={{ width: 40, height: 40, border: '1px solid #444' }} 
        />
      </Box>
    </Box>
  );
};

export default Sidebar;
