import React from 'react';
import { Container, Typography, Box, Accordion, AccordionSummary, AccordionDetails, AppBar, Toolbar, IconButton } from '@mui/material';
import { ExpandMore, ArrowBack } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

const Help = () => {
  const navigate = useNavigate();
  const faqs = [
    { q: "How do I earn Planet Coins?", a: "Earn coins by posting content, getting likes, and daily logins." },
    { q: "What is the withdrawal limit?", a: "The minimum withdrawal is ₹500 via UPI or Bank." },
    { q: "How do I change my profile picture?", a: "Go to Profile and click the Camera icon on your avatar." },
    { q: "Can I delete a post?", a: "Currently, you can contact support to remove specific content." },
    { q: "What is a Verified Badge?", a: "It is given to active users with over 500 followers." },
    { q: "Is SocialPlanet free to use?", a: "Yes, SocialPlanet is free. You earn money for being active!" },
    { q: "How do I refer a friend?", a: "Go to Profile > Settings > Refer to Friends to get your link." },
    { q: "Why is my post not showing?", a: "Ensure you have a stable internet connection and refresh the feed." },
    { q: "How do I contact support?", a: "Email us at support@socialplanet.com for help." },
    { q: "How do I enable Dark Mode?", a: "You can toggle Dark Mode in the Profile Settings menu." }
  ];

  return (
    <Box sx={{ minHeight: '100vh', pb: 12 }}>
      <AppBar position="sticky" sx={{ bgcolor: 'background.paper', color: 'text.primary' }}>
        <Toolbar><IconButton onClick={() => navigate(-1)}><ArrowBack /></IconButton><Typography variant="h6" sx={{ ml: 2 }}>Help Center</Typography></Toolbar>
      </AppBar>
      <Container maxWidth="sm" sx={{ mt: 3 }}>
        {faqs.map((f, i) => (
          <Accordion key={i} sx={{ mb: 1 }}>
            <AccordionSummary expandIcon={<ExpandMore />}><Typography fontWeight="bold">{f.q}</Typography></AccordionSummary>
            <AccordionDetails><Typography variant="body2">{f.a}</Typography></AccordionDetails>
          </Accordion>
        ))}
      </Container>
      <BottomNav />
    </Box>
  );
};
export default Help;