import React, { useState } from 'react';
import { 
  Container, Typography, Box, List, ListItem, ListItemAvatar, 
  Avatar, ListItemText, Divider, AppBar, Toolbar, IconButton, 
  Tooltip, Paper, Button, Badge
} from '@mui/material';
import { 
  ArrowBack, Favorite, ChatBubble, PersonAdd, 
  DeleteSweep, Stars, Verified, NotificationsNone
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

const Notifications = () => {
  const navigate = useNavigate();
  
  const [notifications, setNotifications] = useState([
    { id: 1, user: "Alex Johnson", action: "liked your post", icon: <Favorite />, iconColor: '#ff1744', time: "2m ago", read: false },
    { id: 2, user: "Sarah Miller", action: "commented: 'Love this! 🔥'", icon: <ChatBubble />, iconColor: '#2196f3', time: "15m ago", read: false },
    { id: 3, user: "SocialPlanet Official", action: "sent you a 50 coin bonus!", icon: <Stars />, iconColor: '#e0c341', time: "1h ago", read: true },
    { id: 4, user: "John Doe", action: "reposted your photo", icon: <PersonAdd />, iconColor: '#4caf50', time: "3h ago", read: true },
  ]);

  const clearAll = () => setNotifications([]);

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', pb: 10 }}>
      {/* IMPROVED HEADER: Glassmorphism Effect */}
      <AppBar 
        position="sticky" 
        sx={{ 
          bgcolor: 'background.paper', 
          backgroundImage: 'none', 
          color: 'text.primary', 
          borderBottom: '1px solid',
          borderColor: 'divider',
          backdropFilter: 'blur(10px)',
          boxShadow: 'none'
        }}
      >
        <Toolbar>
          <IconButton onClick={() => navigate(-1)} edge="start" color="inherit">
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" fontWeight="800" sx={{ ml: 2, flexGrow: 1 }}>
            Notifications
          </Typography>
          {notifications.length > 0 && (
            <Tooltip title="Clear All">
              <IconButton onClick={clearAll} sx={{ color: 'error.main' }}>
                <DeleteSweep />
              </IconButton>
            </Tooltip>
          )}
        </Toolbar>
      </AppBar>

      <Container maxWidth="sm" sx={{ mt: 2 }}>
        {notifications.length > 0 ? (
          <Paper 
            elevation={0} 
            sx={{ 
              borderRadius: 3, 
              bgcolor: 'background.paper',
              border: '1px solid',
              borderColor: 'divider',
              overflow: 'hidden' 
            }}
          >
            <List sx={{ p: 0 }}>
              {notifications.map((n, index) => (
                <React.Fragment key={n.id}>
                  <ListItem 
                    alignItems="center" 
                    sx={{ 
                      px: 2,
                      py: 1.5,
                      // Subtle unread indicator using theme-aware colors
                      bgcolor: n.read ? 'transparent' : 'action.hover',
                      borderLeft: n.read ? '4px solid transparent' : '4px solid #e0c341',
                      '&:hover': { bgcolor: 'action.selected' },
                      transition: '0.2s'
                    }}
                  >
                    <ListItemAvatar>
                      <Badge
                        overlap="circular"
                        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                        badgeContent={
                          <Box sx={{ 
                            bgcolor: n.iconColor, 
                            borderRadius: '50%', 
                            p: 0.2, 
                            display: 'flex', 
                            border: '2px solid white' 
                          }}>
                            {React.cloneElement(n.icon, { sx: { fontSize: 12, color: 'white' } })}
                          </Box>
                        }
                      >
                        <Avatar sx={{ bgcolor: 'grey.200', color: 'grey.700', fontWeight: 'bold' }}>
                          {n.user[0]}
                        </Avatar>
                      </Badge>
                    </ListItemAvatar>
                    
                    <ListItemText 
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 0.5 }}>
                          <Typography variant="subtitle2" fontWeight="700" color="text.primary">
                            {n.user}
                          </Typography>
                          {n.user.includes("Official") && <Verified sx={{ fontSize: 16, color: '#2196f3' }} />}
                          <Typography variant="body2" color="text.secondary">
                            {n.action}
                          </Typography>
                        </Box>
                      }
                      secondary={
                        <Typography variant="caption" sx={{ color: 'text.disabled', mt: 0.5, display: 'block' }}>
                          {n.time}
                        </Typography>
                      }
                    />
                  </ListItem>
                  {index < notifications.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          </Paper>
        ) : (
          /* IMPROVED EMPTY STATE */
          <Box sx={{ textAlign: 'center', mt: 15, px: 3 }}>
            <NotificationsNone sx={{ fontSize: 80, color: 'text.disabled', opacity: 0.5 }} />
            <Typography variant="h5" fontWeight="bold" sx={{ mt: 2, color: 'text.primary' }}>
              Quiet for now...
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', mt: 1 }}>
              When friends like your posts or send coins, you'll hear about it here!
            </Typography>
            <Button 
              variant="contained" 
              disableElevation
              sx={{ mt: 4, borderRadius: 10, px: 4, py: 1, fontWeight: 'bold' }}
              onClick={() => navigate('/')}
            >
              Back to Feed
            </Button>
          </Box>
        )}
      </Container>

      <BottomNav />
    </Box>
  );
};

export default Notifications;


