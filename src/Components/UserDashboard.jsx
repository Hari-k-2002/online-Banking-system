import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Box,
  CssBaseline,
  IconButton,
  Divider,
  Grid,
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Snackbar,
  Alert
} from '@mui/material';
import {
  AccountBalance,
  Send,
  Receipt,
  CreditCard,
  MonetizationOn,
  Menu as MenuIcon
} from '@mui/icons-material';
import { styled } from '@mui/system';

const drawerWidth = 240;
const Main = styled('main')(({ theme }) => ({
  flexGrow: 1,
  padding: theme?.spacing(3) || 24,
}));

const sections = ['Account Summary', 'Send Money', 'Transactions', 'Pay Bills', 'Loans'];

export default function UserDashboard() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedSection, setSelectedSection] = useState('Account Summary');

  const [openTransferDialog, setOpenTransferDialog] = useState(false);
  const [openBillDialog, setOpenBillDialog] = useState(false);
  const [openLoanDialog, setOpenLoanDialog] = useState(false);

  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);
  const handleSnackbarClose = () => setSnackbar({ ...snackbar, open: false });

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const drawer = (
    <div>
      <Toolbar>
        <Typography variant="h6">XYZ Bank</Typography>
      </Toolbar>
      <Divider />
      <List>
        {sections.map((text) => (
          <ListItem
            button
            key={text}
            selected={selectedSection === text}
            onClick={() => setSelectedSection(text)}
          >
            <ListItemIcon>
              {{
                'Account Summary': <AccountBalance />,
                'Send Money': <Send />,
                Transactions: <Receipt />,
                'Pay Bills': <CreditCard />,
                Loans: <MonetizationOn />
              }[text]}
            </ListItemIcon>
            <ListItemText primary={text} />
          </ListItem>
        ))}
      </List>
    </div>
  );

  const renderSection = () => {
    switch (selectedSection) {
      case 'Account Summary':
        return (
          <Grid item xs={12} md={6}>
            <Paper elevation={3} sx={{ p: 3 }}>
              <Typography variant="h6">Account Balance</Typography>
              <Typography variant="h4" color="primary">₹ 45,000</Typography>
            </Paper>
          </Grid>
        );

      case 'Send Money':
        return (
          <Grid item xs={12} md={6}>
            <Paper elevation={3} sx={{ p: 3 }}>
              <Typography variant="h6">Send Money</Typography>
              <Button variant="contained" fullWidth onClick={() => setOpenTransferDialog(true)}>
                Open Transfer Form
              </Button>
            </Paper>
          </Grid>
        );

      case 'Transactions':
        return (
          <Grid item xs={12}>
            <Paper elevation={3} sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>Transaction History</Typography>
              <ul>
                <li>+ ₹5000 - Salary (2025-08-01)</li>
                <li>- ₹1200 - Rent (2025-07-30)</li>
                <li>- ₹200 - Electricity Bill (2025-07-25)</li>
              </ul>
            </Paper>
          </Grid>
        );

      case 'Pay Bills':
        return (
          <Grid item xs={12} md={6}>
            <Paper elevation={3} sx={{ p: 3 }}>
              <Typography variant="h6">Pay Bills</Typography>
              <Button variant="outlined" fullWidth onClick={() => setOpenBillDialog(true)}>
                Pay Now
              </Button>
            </Paper>
          </Grid>
        );

      case 'Loans':
        return (
          <Grid item xs={12} md={6}>
            <Paper elevation={3} sx={{ p: 3 }}>
              <Typography variant="h6">Apply for Loan</Typography>
              <Button variant="outlined" color="success" fullWidth onClick={() => setOpenLoanDialog(true)}>
                Apply Now
              </Button>
            </Paper>
          </Grid>
        );

      default:
        return null;
    }
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />

      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          backgroundColor: '#1976d2',
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap>Welcome to Your Dashboard</Typography>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{ display: { xs: 'block', sm: 'none' }, '& .MuiDrawer-paper': { width: drawerWidth } }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{ display: { xs: 'none', sm: 'block' }, '& .MuiDrawer-paper': { width: drawerWidth } }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      <Main>
        <Toolbar />
        <Grid container spacing={3}>
          {renderSection()}
        </Grid>
      </Main>

      {/* Transfer Funds Dialog */}
      <Dialog open={openTransferDialog} onClose={() => setOpenTransferDialog(false)} fullWidth maxWidth="sm">
        <DialogTitle>Transfer Funds</DialogTitle>
        <DialogContent>
          <TextField label="Sender Account" fullWidth margin="normal" />
          <TextField label="Receiver Account" fullWidth margin="normal" />
          <TextField label="Amount (INR)" fullWidth margin="normal" type="number" />
          <TextField label="IFSC Code" fullWidth margin="normal" />
          <TextField label="Remarks" fullWidth margin="normal" />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenTransferDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => {
            setOpenTransferDialog(false);
            showSnackbar("Funds transferred successfully");
          }}>Transfer</Button>
        </DialogActions>
      </Dialog>

      {/* Pay Bills Dialog */}
      <Dialog open={openBillDialog} onClose={() => setOpenBillDialog(false)} fullWidth maxWidth="sm">
        <DialogTitle>Pay Bills</DialogTitle>
        <DialogContent>
          <TextField label="Bill Type (Electricity, Water, etc.)" fullWidth margin="normal" />
          <TextField label="Consumer Number" fullWidth margin="normal" />
          <TextField label="Amount (INR)" fullWidth margin="normal" type="number" />
          <TextField label="Remarks" fullWidth margin="normal" />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenBillDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => {
            setOpenBillDialog(false);
            showSnackbar("Bill paid successfully");
          }}>Pay</Button>
        </DialogActions>
      </Dialog>

      {/* Loan Dialog */}
      <Dialog open={openLoanDialog} onClose={() => setOpenLoanDialog(false)} fullWidth maxWidth="sm">
        <DialogTitle>Loan Application</DialogTitle>
        <DialogContent>
          <TextField label="Loan Type" fullWidth margin="normal" />
          <TextField label="Amount (INR)" fullWidth margin="normal" type="number" />
          <TextField label="Tenure (Years)" fullWidth margin="normal" type="number" />
          <TextField label="Annual Income" fullWidth margin="normal" type="number" />
          <TextField label="PAN" fullWidth margin="normal" />
          <TextField label="Aadhar Number" fullWidth margin="normal" />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenLoanDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => {
            setOpenLoanDialog(false);
            showSnackbar("Loan application submitted");
          }}>Submit</Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for feedback */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleSnackbarClose} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
