import React, { useState, useEffect } from 'react';
import { 
  Paper, BottomNavigation, BottomNavigationAction, 
  Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button 
} from '@mui/material';
import { Home as HomeIcon, AccountCircle, HelpCenter, Logout } from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [value, setValue] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (location.pathname === '/') setValue(0);
    else if (location.pathname === '/profile') setValue(1);
    else if (location.pathname === '/help') setValue(2);
  }, [location.pathname]);

  const handleConfirmLogout = () => {
    localStorage.clear();
    window.location.href = '/login';
  };

  return (
    <>
      <Paper sx={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 1000, borderTop: '1px solid #eee' }} elevation={10}>
        <BottomNavigation
          showLabels
          value={value}
          onChange={(event, newValue) => {
            if (newValue === 0) navigate('/');
            if (newValue === 1) navigate('/profile');
            if (newValue === 2) navigate('/help');
          }}
          sx={{
            height: 65,
            '& .Mui-selected': {
              '& .MuiBottomNavigationAction-label': { color: '#e0c341', fontWeight: 'bold' },
              '& .MuiSvgIcon-root': { color: '#e0c341' },
            },
            '& .MuiBottomNavigationAction-root': { minWidth: 'auto', padding: '6px 0' }
          }}
        >
          <BottomNavigationAction label="Home" icon={<HomeIcon />} />
          <BottomNavigationAction label="Profile" icon={<AccountCircle />} />
          <BottomNavigationAction label="Help" icon={<HelpCenter />} />
          <BottomNavigationAction label="Logout" icon={<Logout />} onClick={() => setOpen(true)} />
        </BottomNavigation>
      </Paper>

      <Dialog open={open} onClose={() => setOpen(false)} PaperProps={{ sx: { borderRadius: 3 } }}>
        <DialogTitle sx={{ fontWeight: 'bold' }}>Logout?</DialogTitle>
        <DialogContent><DialogContentText>Are you sure you want to leave SocialPlanet?</DialogContentText></DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setOpen(false)} color="inherit">Cancel</Button>
          <Button onClick={handleConfirmLogout} variant="contained" sx={{ bgcolor: '#e0c341', borderRadius: 5, fontWeight: 'bold', '&:hover': { bgcolor: '#c9af3a' } }}>Logout</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default BottomNav;






