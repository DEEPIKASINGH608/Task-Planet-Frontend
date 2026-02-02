import React, { useState, useEffect, useCallback } from 'react';
import { 
  Container, Box, Avatar, Typography, Card, Grid, Paper, Button, Tooltip, 
  AppBar, Toolbar, IconButton, Switch, List, ListItem, ListItemText, 
  TextField, Dialog, DialogTitle, DialogContent, DialogActions, 
  CircularProgress, Snackbar, LinearProgress, Skeleton, ListItemIcon
} from '@mui/material';
import { 
  MonetizationOn, Verified, Settings, WorkspacePremium, EmojiEvents, PhotoCamera,
  DarkMode, ArrowBack, Edit, CheckCircle, MilitaryTech, Stars, Logout, GroupAdd, 
  FavoriteBorder, ChatBubbleOutline, Share
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import BottomNav from '../components/BottomNav';

const Profile = ({ darkMode, setDarkMode }) => {
  const navigate = useNavigate();
  const username = localStorage.getItem('username') || "User";
  
  // States
  const [myPosts, setMyPosts] = useState([]);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bio, setBio] = useState(localStorage.getItem('userBio') || "Exploring SocialPlanet! 🚀");
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [tempBio, setTempBio] = useState("");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [profilePic, setProfilePic] = useState(localStorage.getItem('userPic') || "");
  const [snackOpen, setSnackOpen] = useState(false);
  const [snackMessage, setSnackMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  // Helper: Compress Profile Picture
  const compressImage = (file) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const size = 300; 
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, size, size);
          resolve(canvas.toDataURL('image/jpeg', 0.8));
        };
      };
    });
  };

  const fetchProfileData = useCallback(async () => {
    try {
      setLoading(true);
      const [postsRes, userRes] = await Promise.all([
        axios.get(`https://task-planet-backend-mu.vercel.app/api/posts/user/${username}`),
        axios.get(`https://task-planet-backend-mu.vercel.app/api/users/info/${username}`).catch(() => null)
      ]);
      
      setMyPosts(postsRes.data);
      if (userRes?.data) {
          setUserData(userRes.data);
          if (userRes.data.bio) {
              setBio(userRes.data.bio);
              localStorage.setItem('userBio', userRes.data.bio);
          }
      }
    } catch (e) { 
      console.error("Error fetching data", e); 
    } finally {
      setLoading(false);
    }
  }, [username]);

  useEffect(() => { 
    fetchProfileData(); 
  }, [fetchProfileData]);

// 1. Update the URL to match your User logic (usually /api/users/...)
const saveBio = async () => {
  if (!tempBio.trim()) return setIsEditingBio(false);
  setIsSaving(true);
  try {
    // Make sure this URL matches your backend route exactly!
    await axios.put(`https://task-planet-backend-mu.vercel.app/api/users/update/${username}`, { bio: tempBio });
    setBio(tempBio);
    localStorage.setItem('userBio', tempBio);
    setIsEditingBio(false);
    showToast("Bio Updated! ✨");
  } catch (err) {
    showToast("Server Error: Bio not saved to database.");
  } finally { setIsSaving(false); }
};

const handlePicUpload = async (e) => {
  const file = e.target.files[0];
  if (file) {
    setIsSaving(true);
    try {
      const compressed = await compressImage(file);
      // Send to server FIRST
      await axios.put(`https://task-planet-backend-mu.vercel.app/api/users/update/${username}`, { profilePic: compressed });
      
      // If successful, update UI and LocalStorage
      setProfilePic(compressed);
      localStorage.setItem('userPic', compressed);
      showToast("Photo Updated! 📸");
    } catch (err) { 
      showToast("Upload failed. Check server connection."); 
    } finally { setIsSaving(false); }
  }
};
  

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const showToast = (msg) => { setSnackMessage(msg); setSnackOpen(true); };

  return (
    <Box sx={{ pb: 10, bgcolor: 'background.default', color: 'text.primary', minHeight: '100vh', transition: '0.3s' }}>
      <AppBar position="sticky" elevation={0} sx={{ bgcolor: 'background.paper', color: 'text.primary', borderBottom: '1px solid', borderColor: 'divider' }}>
        <Toolbar>
          <IconButton onClick={() => navigate('/')} color="inherit"><ArrowBack /></IconButton>
          <Typography variant="h6" fontWeight="bold" sx={{ flexGrow: 1, ml: 1 }}>My Space</Typography>
          <IconButton onClick={() => setSettingsOpen(true)} color="inherit"><Settings /></IconButton>
        </Toolbar>
      </AppBar>

      <Container maxWidth="sm" sx={{ pt: 3 }}>
        <Card sx={{ p: 4, textAlign: 'center', borderRadius: 6, bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', position: 'relative', overflow: 'visible' }}>
          <Box sx={{ position: 'relative', display: 'inline-block', mt: -2, mb: 2 }}>
            <Avatar src={profilePic} sx={{ width: 120, height: 120, mx: 'auto', border: '5px solid', borderColor: 'background.paper', boxShadow: '0 8px 20px rgba(0,0,0,0.1)', bgcolor: '#e0c341', fontSize: '3rem' }}>
              {username[0]?.toUpperCase()}
            </Avatar>
            <IconButton component="label" sx={{ position: 'absolute', bottom: 5, right: 5, bgcolor: '#e0c341', color: 'white' }} size="small">
              <PhotoCamera sx={{ fontSize: 18 }} />
              <input type="file" hidden accept="image/*" onChange={handlePicUpload} />
            </IconButton>
          </Box>

          <Typography variant="h5" fontWeight="900" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5 }}>
            {username} <Verified sx={{ color: '#2196f3', fontSize: 20 }} />
          </Typography>
          
          <Box sx={{ minHeight: 40, mt: 1, px: 2 }}>
            {isEditingBio ? (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <TextField fullWidth size="small" variant="outlined" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }} value={tempBio} onChange={(e) => setTempBio(e.target.value)} autoFocus />
                {isSaving ? <CircularProgress size={20} /> : <IconButton onClick={saveBio} color="primary"><CheckCircle /></IconButton>}
              </Box>
            ) : (
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                <Typography color="textSecondary" sx={{ fontSize: '0.95rem' }}>{bio}</Typography>
                <IconButton size="small" onClick={() => { setTempBio(bio); setIsEditingBio(true); }}><Edit sx={{ fontSize: 16 }} /></IconButton>
              </Box>
            )}
          </Box>

          <Box sx={{ mt: 3, mb: 2, px: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
              <Typography variant="caption" fontWeight="bold">Planet XP: {userData?.xp || "450"}</Typography>
              <Typography variant="caption" fontWeight="bold">Level 12</Typography>
            </Box>
            <LinearProgress variant="determinate" value={65} sx={{ height: 8, borderRadius: 5, bgcolor: 'action.hover', '& .MuiLinearProgress-bar': { bgcolor: '#2196f3' } }} />
          </Box>

          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={6}><Paper sx={{ p: 2, borderRadius: 4, bgcolor: darkMode ? 'rgba(224, 195, 65, 0.1)' : '#fff9e6' }}><MonetizationOn sx={{ color: '#e0c341' }} /><Typography variant="h6">₹{userData?.earnings || "0"}</Typography><Typography variant="caption">WALLET</Typography></Paper></Grid>
            <Grid item xs={6}><Paper sx={{ p: 2, borderRadius: 4, bgcolor: darkMode ? 'rgba(33, 150, 243, 0.1)' : '#f0f7ff' }}><EmojiEvents sx={{ color: '#2196f3' }} /><Typography variant="h6">Rank #42</Typography><Typography variant="caption">GLOBAL</Typography></Paper></Grid>
          </Grid>
        </Card>

        <Grid container spacing={2} sx={{ my: 3 }}>
          {[{ l: 'Posts', v: myPosts.length }, { l: 'Followers', v: userData?.followers?.length || 0 }, { l: 'Following', v: userData?.following?.length || 0 }].map((s, i) => (
            <Grid item xs={4} key={i} sx={{ textAlign: 'center' }}><Typography variant="h6" fontWeight="bold">{s.v}</Typography><Typography variant="caption" color="textSecondary">{s.l.toUpperCase()}</Typography></Grid>
          ))}
        </Grid>

        <Paper sx={{ p: 2, mb: 4, borderRadius: 4, display: 'flex', justifyContent: 'space-around', alignItems: 'center', bgcolor: 'background.paper' }}>
          <Tooltip title="Early Member"><Stars sx={{ fontSize: 35, color: '#e0c341' }} /></Tooltip>
          <Tooltip title="Top Earner"><WorkspacePremium sx={{ fontSize: 35, color: '#ffd700' }} /></Tooltip>
          <Tooltip title="Active Poster"><MilitaryTech sx={{ fontSize: 35, color: '#4caf50' }} /></Tooltip>
          <IconButton onClick={() => showToast("Profile shared!")}><Share sx={{ fontSize: 25, color: '#2196f3' }} /></IconButton>
        </Paper>

        <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>Recent Activity</Typography>
        {loading ? <Skeleton variant="rectangular" height={150} sx={{ borderRadius: 4 }} /> : myPosts.map((post) => (
          <Card key={post._id} sx={{ mb: 2, borderRadius: 4, bgcolor: 'background.paper' }}>
            <Box sx={{ p: 2 }}><Typography variant="body2">{post.content}</Typography></Box>
            {post.imageUrl && <Box component="img" src={post.imageUrl} sx={{ width: '100%', maxHeight: 300, objectFit: 'cover' }} />}
            <Box sx={{ px: 2, py: 1.5, display: 'flex', gap: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}><FavoriteBorder fontSize="small" sx={{ color: 'error.main' }} /><Typography variant="caption">{post.likes?.length || 0}</Typography></Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}><ChatBubbleOutline fontSize="small" sx={{ color: 'primary.main' }} /><Typography variant="caption">{post.comments?.length || 0}</Typography></Box>
            </Box>
          </Card>
        ))}

        <Dialog open={settingsOpen} onClose={() => setSettingsOpen(false)} fullWidth maxWidth="xs" PaperProps={{ sx: { borderRadius: 5 } }}>
          <DialogTitle sx={{ fontWeight: 'bold' }}>Settings</DialogTitle>
          <DialogContent>
            <List>
              <ListItem secondaryAction={<Switch checked={darkMode} onChange={() => setDarkMode(!darkMode)} />}><ListItemIcon><DarkMode /></ListItemIcon><ListItemText primary="Dark Mode" /></ListItem>
              <ListItem button onClick={handleLogout} sx={{ color: 'error.main' }}><ListItemIcon><Logout color="error" /></ListItemIcon><ListItemText primary="Logout" /></ListItem>
            </List>
          </DialogContent>
        </Dialog>
        <Snackbar open={snackOpen} autoHideDuration={3000} onClose={() => setSnackOpen(false)} message={snackMessage} />
      </Container>
      <BottomNav />
    </Box>
  );
};
export default Profile;

