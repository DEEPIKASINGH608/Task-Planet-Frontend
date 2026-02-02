import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Card, Typography, Box, IconButton, CircularProgress, AppBar, Toolbar } from '@mui/material';
import { ArrowBack, Verified } from '@mui/icons-material';
import axios from 'axios';
import BottomNav from '../components/BottomNav';

const PostDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const res = await axios.get(`https://task-planet-backend-mu.vercel.app/api/posts/${id}`);
                setPost(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchPost();
    }, [id]);

    if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}><CircularProgress sx={{ color: '#e0c341' }} /></Box>;

    return (
        <Box sx={{ minHeight: '100vh', pb: 10, bgcolor: '#f0f2f5' }}>
            <AppBar position="sticky" sx={{ bgcolor: 'white', color: 'black', boxShadow: 'none', borderBottom: '1px solid #ddd' }}>
                <Toolbar>
                    <IconButton onClick={() => navigate(-1)} sx={{ mr: 1 }}><ArrowBack /></IconButton>
                    <Typography variant="h6" fontWeight="bold">Post</Typography>
                </Toolbar>
            </AppBar>

            <Container maxWidth="sm" sx={{ mt: 3 }}>
                {post ? (
                    <Card sx={{ borderRadius: 3, overflow: 'hidden' }}>
                        <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <Typography fontWeight="bold">{post.username}</Typography>
                            <Verified sx={{ fontSize: 16, color: '#2196f3' }} />
                        </Box>
                        <Box sx={{ px: 2, pb: 2 }}>
                            <Typography variant="body1">{post.content}</Typography>
                        </Box>
                        {post.imageUrl && (
                            <Box component="img" src={post.imageUrl} sx={{ width: '100%', maxHeight: '500px', objectFit: 'contain' }} />
                        )}
                    </Card>
                ) : (
                    <Typography textAlign="center">Post not found.</Typography>
                )}
            </Container>
            <BottomNav />
        </Box>
    );
};

export default PostDetails;


