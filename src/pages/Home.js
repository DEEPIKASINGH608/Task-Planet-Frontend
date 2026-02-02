import React, { useState, useEffect, useCallback } from 'react';
import {
    Container, AppBar, Toolbar, Typography, Card, TextField,
    Button, Avatar, Box, IconButton, Divider, Snackbar,
    CircularProgress, Menu, MenuItem, ListItemIcon, Fade, Badge // Added Badge import
} from '@mui/material';
import {
    Favorite, FavoriteBorder, ChatBubbleOutline,
    MonetizationOn, AddPhotoAlternate, Send,
    Share, NotificationsNone, Verified, Close,
    MoreVert, Edit, Delete, Report
} from '@mui/icons-material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

const Home = () => {
    const [posts, setPosts] = useState([]);
    const [content, setContent] = useState("");
    const [base64Image, setBase64Image] = useState("");
    const [commentInput, setCommentInput] = useState({});
    const [loading, setLoading] = useState(true);
    const [snackOpen, setSnackOpen] = useState(false);
    const [snackMessage, setSnackMessage] = useState("");
    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedPost, setSelectedPost] = useState(null);
    const [isPosting, setIsPosting] = useState(false);
    const [notifCount, setNotifCount] = useState(5);
    const [isEditing, setIsEditing] = useState(false);
    const [editPostId, setEditPostId] = useState(null);
    
    const navigate = useNavigate();
    const username = localStorage.getItem('username');
    const userPic = localStorage.getItem('userPic') || "";

    const fetchPosts = useCallback(async () => {
        try {
            const res = await axios.get('https://task-planet-backend-mu.vercel.app/api/posts');
            setPosts(res.data);
        } catch (err) {
            console.error("Fetch error:", err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (!username) navigate('/login');
        fetchPosts();
    }, [fetchPosts, username, navigate]);

    const showToast = (msg) => {
        setSnackMessage(msg);
        setSnackOpen(true);
    };

    const compressImage = (file) => {
        return new Promise((resolve) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = (event) => {
                const img = new Image();
                img.src = event.target.result;
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    const MAX_WIDTH = 1000; 
                    const scaleSize = MAX_WIDTH / img.width;
                    canvas.width = MAX_WIDTH;
                    canvas.height = img.height * scaleSize;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                    resolve(canvas.toDataURL('image/jpeg', 0.7));
                };
            };
        });
    };

    const handleCreatePost = async () => {
        if (!content.trim() && !base64Image) return;
        setIsPosting(true);
        try {
            await axios.post('https://task-planet-backend-mu.vercel.app/api/posts', {
                username, content, imageUrl: base64Image
            });
            setContent("");
            setBase64Image("");
            fetchPosts();
            showToast("Post shared successfully! ✨");
        } catch (err) {
            showToast("Error: Server limit exceeded.");
        } finally {
            setIsPosting(false);
        }
    };

    const handleLike = async (id) => {
        const originalPosts = [...posts];
        setPosts(posts.map(p => p._id === id ? {
            ...p, likes: p.likes.includes(username) ? p.likes.filter(u => u !== username) : [...p.likes, username]
        } : p));

        try {
            await axios.put(`https://task-planet-backend-mu.vercel.app/api/posts/like/${id}`, { username });
        } catch (err) {
            setPosts(originalPosts);
        }
    };

    const handleComment = async (postId) => {
        const text = commentInput[postId];
        if (!text) return;
        const originalPosts = [...posts];
        const newComment = { username, text, createdAt: new Date() };
        
        setPosts(posts.map(p => p._id === postId ? { ...p, comments: [...(p.comments || []), newComment] } : p));
        setCommentInput({ ...commentInput, [postId]: "" });

        try {
            await axios.put(`https://task-planet-backend-mu.vercel.app/api/posts/comment/${postId}`, { username, text });
        } catch (err) {
            setPosts(originalPosts);
            showToast("Comment failed to sync.");
        }
    };

    const handleShare = async (post) => {
        const shareData = {
            title: 'SocialPlanet',
            text: `Check out ${post.username}'s post!`,
            url: `${window.location.origin}/post/${post._id}`,
        };
        try {
            if (navigator.share) await navigator.share(shareData);
            else {
                await navigator.clipboard.writeText(shareData.url);
                showToast("Link copied to clipboard! 📋");
            }
        } catch (err) { console.log("Share failed", err); }
    };

    const handleMenuOpen = (event, post) => { 
        setAnchorEl(event.currentTarget); 
        setSelectedPost(post); 
    };

    const handleMenuClose = () => { 
        setAnchorEl(null); 
        setSelectedPost(null); 
    };

    const handleDelete = async () => {
        try {
            await axios.delete(`https://task-planet-backend-mu.vercel.app/api/posts/${selectedPost._id}`);
            showToast("Post deleted.");
            fetchPosts();
            handleMenuClose();
        } catch (err) { showToast("Delete failed."); }
    };

    const handleEdit = () => {
        setContent(selectedPost.content);
        setBase64Image(selectedPost.imageUrl);
        setIsEditing(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        handleMenuClose(); // Deletes old one to "replace" with edit
    };

    return (
        <Box sx={{ minHeight: '100vh', pb: 10, bgcolor: 'background.default' }}>
            <AppBar position="sticky" elevation={0} sx={{ bgcolor: 'background.paper', color: 'text.primary', borderBottom: '1px solid', borderColor: 'divider' }}>
                <Toolbar sx={{ justifyContent: 'space-between' }}>
                    <Typography variant="h5" fontWeight="900" sx={{ color: '#e0c341', cursor: 'pointer' }} onClick={() => navigate('/')}>
                        SocialPlanet
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <IconButton onClick={() => navigate('/notifications')}>
                            <Badge badgeContent={notifCount} color="error">
                                <NotificationsNone sx={{ color: 'text.primary' }} />
                            </Badge>
                        </IconButton>
                        <Box sx={{ display: 'flex', alignItems: 'center', bgcolor: '#fff9e6', px: 1.5, py: 0.6, borderRadius: 5, cursor: 'pointer' }} onClick={() => navigate('/withdraw')}>
                            <MonetizationOn sx={{ color: '#e0c341', fontSize: 20 }} />
                            <Typography fontWeight="800" sx={{ ml: 0.5, fontSize: 14, color: '#000' }}>1,250</Typography>
                        </Box>
                    </Box>
                </Toolbar>
            </AppBar>

            <Container maxWidth="sm" sx={{ mt: 3 }}>
                {/* Post Creation Card */}
                <Card sx={{ p: 2.5, mb: 3, borderRadius: 4, bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider' }}>
                    <Box sx={{ display: 'flex', gap: 2 }}>
                        <Avatar src={userPic} sx={{ width: 45, height: 45, bgcolor: '#e0c341' }}>{username?.[0]?.toUpperCase()}</Avatar>
                        <TextField 
                            fullWidth multiline placeholder="What's happening?" variant="standard" 
                            InputProps={{ disableUnderline: true, sx: { fontSize: '1.1rem', color: 'text.primary' } }} 
                            value={content} onChange={(e) => setContent(e.target.value)} 
                        />
                    </Box>
                    {base64Image && (
                        <Box sx={{ position: 'relative', mt: 2, width: 'fit-content' }}>
                            <Box component="img" src={base64Image} sx={{ width: 100, height: 100, borderRadius: 2, objectFit: 'cover' }} />
                            <IconButton size="small" onClick={() => setBase64Image("")} sx={{ position: 'absolute', top: -8, right: -8, bgcolor: '#ff4d4d', color: 'white' }}><Close sx={{ fontSize: 12 }} /></IconButton>
                        </Box>
                    )}
                    <Divider sx={{ my: 1.5 }} />
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <IconButton component="label" sx={{ color: '#e0c341' }}>
                            <AddPhotoAlternate /><input type="file" hidden accept="image/*" onChange={async (e) => setBase64Image(await compressImage(e.target.files[0]))} />
                        </IconButton>
                        <Button variant="contained" disabled={isPosting} sx={{ bgcolor: '#e0c341', borderRadius: 8, fontWeight: 'bold' }} onClick={handleCreatePost}>
                            {isPosting ? <CircularProgress size={24} /> : "Post"}
                        </Button>
                    </Box>
                </Card>

                {/* Posts Feed */}
                {loading ? <Box sx={{ textAlign: 'center', mt: 10 }}><CircularProgress sx={{ color: '#e0c341' }} /></Box> : 
                    posts.map((post) => (
                        <Card key={post._id} sx={{ mb: 2.5, borderRadius: 4, bgcolor: 'background.paper', color: 'text.primary', border: '1px solid', borderColor: 'divider', overflow: 'hidden' }}>
                            <Box sx={{ p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                    <Avatar src={post.userProfilePic} sx={{ width: 40, height: 40, bgcolor: '#e0c341' }}>{post.username?.[0].toUpperCase()}</Avatar>
                                    <Box>
                                        <Typography variant="subtitle2" fontWeight="800">{post.username} <Verified sx={{ fontSize: 14, color: '#2196f3', ml: 0.5 }} /></Typography>
                                        <Typography variant="caption" color="text.secondary">{new Date(post.createdAt).toLocaleDateString()}</Typography>
                                    </Box>
                                </Box>
                                <IconButton onClick={(e) => handleMenuOpen(e, post)}><MoreVert /></IconButton>
                            </Box>
                            
                            <Box sx={{ px: 2, pb: 1.5 }}><Typography variant="body2">{post.content}</Typography></Box>
                            
                            {post.imageUrl && <Box component="img" src={post.imageUrl} sx={{ width: '100%', maxHeight: 450, objectFit: 'contain', bgcolor: '#000' }} />}
                            
                            <Box sx={{ px: 1, py: 0.5, display: 'flex', gap: 1 }}>
                                <Button size="small" color={post.likes?.includes(username) ? "error" : "inherit"} startIcon={post.likes?.includes(username) ? <Favorite /> : <FavoriteBorder />} onClick={() => handleLike(post._id)}>
                                    {post.likes?.length || 0}
                                </Button>
                                <Button size="small" color="inherit" startIcon={<ChatBubbleOutline />}>
                                    {post.comments?.length || 0}
                                </Button>
                                <IconButton sx={{ ml: 'auto' }} onClick={() => handleShare(post)}><Share fontSize="small" /></IconButton>
                            </Box>

                            <Divider sx={{ mx: 2, opacity: 0.5 }} />
                            
                            <Box sx={{ p: 2, bgcolor: 'action.hover' }}>
                                {post.comments?.map((c, i) => (
                                    <Typography key={i} variant="body2" sx={{ mb: 0.5 }}>
                                        <span style={{ fontWeight: '800' }}>{c.username}</span> {c.text}
                                    </Typography>
                                ))}
                                <Box sx={{ display: 'flex', mt: 1, gap: 1 }}>
                                    <TextField 
                                        fullWidth size="small" placeholder="Comment..." 
                                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: 5, bgcolor: 'background.paper' } }} 
                                        value={commentInput[post._id] || ""} 
                                        onChange={(e) => setCommentInput({ ...commentInput, [post._id]: e.target.value })} 
                                        onKeyPress={(e) => e.key === 'Enter' && handleComment(post._id)} 
                                    />
                                    <IconButton onClick={() => handleComment(post._id)} sx={{ color: '#e0c341' }}><Send /></IconButton>
                                </Box>
                            </Box>
                        </Card>
                    ))
                }
            </Container>

            {/* Post Options Menu */}
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose} TransitionComponent={Fade}>
                {selectedPost?.username === username ? [
                    <MenuItem key="edit" onClick={handleEdit}><ListItemIcon><Edit fontSize="small" /></ListItemIcon>Edit</MenuItem>,
                    <MenuItem key="delete" onClick={handleDelete} sx={{ color: 'error.main' }}><ListItemIcon><Delete fontSize="small" color="error" /></ListItemIcon>Delete</MenuItem>
                ] : (
                    <MenuItem onClick={handleMenuClose}><ListItemIcon><Report fontSize="small" /></ListItemIcon>Report</MenuItem>
                )}
            </Menu>

            <Snackbar open={snackOpen} autoHideDuration={2500} onClose={() => setSnackOpen(false)} message={snackMessage} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }} />
            <BottomNav />
        </Box>
    );
};

export default Home;



