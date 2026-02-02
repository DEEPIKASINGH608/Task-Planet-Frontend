import React from 'react';
import { Container, Box, Typography, TextField, Button, Card, AppBar, Toolbar, IconButton } from '@mui/material';
import { ArrowBack, AccountBalance } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const Withdraw = () => {
  const navigate = useNavigate();
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static" sx={{ bgcolor: 'background.paper', color: 'text.primary' }}>
        <Toolbar>
          <IconButton onClick={() => navigate(-1)}><ArrowBack /></IconButton>
          <Typography variant="h6" sx={{ ml: 2 }}>Withdrawal</Typography>
        </Toolbar>
      </AppBar>
      <Container maxWidth="sm" sx={{ mt: 4 }}>
        <Card sx={{ p: 3, borderRadius: 4 }}>
          <Typography variant="h5" fontWeight="bold" gutterBottom>Transfer to Bank</Typography>
          <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>Available Balance: ₹1,250</Typography>
          <TextField fullWidth label="Amount to Withdraw" type="number" sx={{ mb: 2 }} />
          <TextField fullWidth label="UPI ID or Bank Account" sx={{ mb: 3 }} />
          <Button fullWidth variant="contained" size="large" sx={{ py: 2, borderRadius: 3 }}>
            Request Payout
          </Button>
        </Card>
      </Container>
    </Box>
  );
};
export default Withdraw;