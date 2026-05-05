import React from 'react';
import { Box, Typography, Button, TextField, InputAdornment, Stack } from '@mui/material';
import { Search, Download, Plus } from 'lucide-react';

const Header = () => {
  return (
    <Box 
      sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        mb: 4,
        px: { xs: 2, md: 0 }
      }}
    >
      <Box>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
          Planning for 26.02.2026
        </Typography>
        <Stack direction="row" spacing={2} sx={{ color: '#666' }}>
          <Typography variant="body2">30 trucks</Typography>
          <Typography variant="body2">•</Typography>
          <Typography variant="body2">10 trips</Typography>
          <Typography variant="body2">•</Typography>
          <Typography variant="body2">531 orders</Typography>
        </Stack>
      </Box>

      <Stack direction="row" spacing={2} alignItems="center">
        <TextField
          size="small"
          placeholder="Search"
          variant="outlined"
          sx={{
            width: 300,
            display: { xs: 'none', lg: 'block' },
            '& .MuiOutlinedInput-root': {
              borderRadius: '10px',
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
        <Button 
          variant="contained" 
          sx={{ 
            bgcolor: '#111', 
            color: 'white', 
            '&:hover': { bgcolor: '#222' },
            px: 3
          }}
        >
          New planning
        </Button>
        <Button 
          variant="contained" 
          startIcon={<Download size={18} />}
          sx={{ 
            bgcolor: '#E91E63', 
            color: 'white', 
            '&:hover': { bgcolor: '#C2185B' },
            px: 3
          }}
        >
          Export
        </Button>
      </Stack>
    </Box>
  );
};

export default Header;
