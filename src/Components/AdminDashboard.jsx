import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Button,
  CssBaseline,
  Divider,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';

const drawerWidth = 240;

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [selectedPage, setSelectedPage] = useState('Dashboard');
  const [users, setUsers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/users'); // replace with actual endpoint
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error('Failed to fetch users', err);
    }
    setLoading(false);
  };

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/transactions');
      const data = await res.json();
      setTransactions(data);
    } catch (err) {
      console.error('Failed to fetch transactions', err);
    }
    setLoading(false);
  };

  const fetchLoans = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/loans');
      const data = await res.json();
      setLoans(data);
    } catch (err) {
      console.error('Failed to fetch loans', err);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (selectedPage === 'Users') fetchUsers();
    else if (selectedPage === 'Transactions') fetchTransactions();
    else if (selectedPage === 'Loans') fetchLoans();
  }, [selectedPage]);

  const handleLogout = () => {
    localStorage.removeItem('adminId');
    navigate('/admin/login');
  };

  const menuItems = [
    { text: 'Dashboard', action: () => setSelectedPage('Dashboard') },
    { text: 'All Users', action: () => setSelectedPage('Users') },
    { text: 'All Transactions', action: () => setSelectedPage('Transactions') },
    { text: 'Loan Approvals', action: () => setSelectedPage('Loans') },
  ];

  const renderTable = (rows, columns) => (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            {columns.map((col, i) => (
              <TableCell key={i}><strong>{col.label}</strong></TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row, i) => (
            <TableRow key={i}>
              {columns.map((col, j) => (
                <TableCell key={j}>{row[col.key]}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );

  const renderContent = () => {
    if (loading) return <CircularProgress />;

    switch (selectedPage) {
      case 'Users':
        return renderTable(users, [
          { label: 'Full Name', key: 'fullName' },
          { label: 'Email', key: 'email' },
          { label: 'Username', key: 'username' },
        ]);
      case 'Transactions':
        return renderTable(transactions, [
          { label: 'From', key: 'fromAccount' },
          { label: 'To', key: 'toAccount' },
          { label: 'Amount', key: 'amount' },
          { label: 'Date', key: 'date' },
        ]);
      case 'Loans':
        return renderTable(loans, [
          { label: 'Applicant', key: 'applicantName' },
          { label: 'Amount', key: 'loanAmount' },
          { label: 'Status', key: 'status' },
        ]);
      default:
        return (
          <Typography variant="h6" sx={{ mt: 2 }}>
            Welcome to the <strong>XYZ Bank</strong> Admin Dashboard!
          </Typography>
        );
    }
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      {/* AppBar */}
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          backgroundColor: '#0a2540',
        }}
      >
        <Toolbar>
          <Typography variant="h6" noWrap sx={{ flexGrow: 1 }}>
            XYZ Bank — Admin Panel
          </Typography>
          <Button color="inherit" onClick={handleLogout}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      {/* Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: 'border-box',
            backgroundColor: '#f4f6f8',
          },
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: 'auto' }}>
          <List>
            {menuItems.map((item, index) => (
              <ListItem
                button
                key={index}
                onClick={item.action}
                sx={{
                  '&:hover': { backgroundColor: '#e3f2fd' },
                  backgroundColor: selectedPage === item.text ? '#bbdefb' : 'transparent',
                }}
              >
                <ListItemText primary={item.text} />
              </ListItem>
            ))}
          </List>
          <Divider />
        </Box>
      </Drawer>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          backgroundColor: '#ffffff',
          minHeight: '100vh',
        }}
      >
        <Toolbar />
        {renderContent()}
      </Box>
    </Box>
  );
}
