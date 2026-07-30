import * as React from 'react';
import { styled, alpha, useTheme } from '@mui/material/styles';
import MuiAppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import InputBase from '@mui/material/InputBase';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Badge from '@mui/material/Badge';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import Person2OutlinedIcon from '@mui/icons-material/Person2Outlined';
import Logout from '@mui/icons-material/Logout';
import AccountCircle from '@mui/icons-material/AccountCircle';
import Security from '@mui/icons-material/Security';

const drawerWidth = 240;

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  variants: [
    {
      props: ({ open }) => open,
      style: {
        marginLeft: drawerWidth,
        width: `calc(100% - ${drawerWidth}px)`,
        transition: theme.transitions.create(['width', 'margin'], {
          easing: theme.transitions.easing.sharp,
          duration: theme.transitions.duration.enteringScreen,
        }),
      },
    },
  ],
}));

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginRight: theme.spacing(1),
  marginLeft: theme.spacing(1),
  width: 'auto',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(2),
    width: 'auto',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 1.5),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(3.5)})`,
    transition: theme.transitions.create('width'),
    width: '90px',
    [theme.breakpoints.up('sm')]: {
      width: '14ch',
    },
    [theme.breakpoints.up('md')]: {
      width: '20ch',
    },
  },
}));

export default function Topbar({ open, handleDrawerOpen, setMode }) {
  const theme = useTheme();

  // Menu States
  const [anchorElNotif, setAnchorElNotif] = React.useState(null);
  const [anchorElProfile, setAnchorElProfile] = React.useState(null);
  const [anchorElSettings, setAnchorElSettings] = React.useState(null);

  // Snackbar State
  const [toastMsg, setToastMsg] = React.useState("");

  const handleOpenNotif = (e) => setAnchorElNotif(e.currentTarget);
  const handleCloseNotif = () => setAnchorElNotif(null);

  const handleOpenProfile = (e) => setAnchorElProfile(e.currentTarget);
  const handleCloseProfile = () => setAnchorElProfile(null);

  const handleOpenSettings = (e) => setAnchorElSettings(e.currentTarget);
  const handleCloseSettings = () => setAnchorElSettings(null);

  const handleSearchKeyDown = (e) => {
    if (e.key === "Enter" && e.target.value.trim()) {
      setToastMsg(`Searching for "${e.target.value.trim()}"...`);
    }
  };

  return (
    <AppBar position="fixed" open={open}>
      <Toolbar sx={{ px: { xs: 1, sm: 2 } }}>
        <IconButton
          color="inherit"
          aria-label="open drawer"
          onClick={handleDrawerOpen}
          edge="start"
          sx={[
            { marginRight: { xs: 1, sm: 3 } },
            open && { display: 'none' },
          ]}
        >
          <MenuIcon />
        </IconButton>
        <Search>
          <SearchIconWrapper>
            <SearchIcon />
          </SearchIconWrapper>
          <StyledInputBase
            placeholder="Search…"
            inputProps={{ 'aria-label': 'search' }}
            onKeyDown={handleSearchKeyDown}
          />
        </Search>

        <Box sx={{ flexGrow: 1 }} />

        <Stack direction={"row"} spacing={{ xs: 0.5, sm: 1 }}>
          {/* Light / Dark Mode Toggle Button */}
          <IconButton
            onClick={() => {
              localStorage.setItem(
                "currentMode",
                theme.palette.mode === "dark" ? "light" : "dark"
              );
              if (setMode) {
                setMode((prevMode) =>
                  prevMode === "light" ? "dark" : "light"
                );
              }
            }}
            color="inherit"
            size="small"
          >
            {theme.palette.mode === "light" ? (
              <LightModeOutlinedIcon />
            ) : (
              <DarkModeOutlinedIcon />
            )}
          </IconButton>

          {/* Notifications Button & Menu */}
          <IconButton color="inherit" size="small" onClick={handleOpenNotif}>
            <Badge badgeContent={3} color="secondary">
              <NotificationsOutlinedIcon />
            </Badge>
          </IconButton>
          <Menu
            anchorEl={anchorElNotif}
            open={Boolean(anchorElNotif)}
            onClose={handleCloseNotif}
            PaperProps={{ sx: { width: 280, borderRadius: 2, mt: 1 } }}
          >
            <Box px={2} py={1}>
              <ListItemText
                primary="Notifications"
                primaryTypographyProps={{ fontWeight: "bold" }}
              />
            </Box>
            <Divider />
            <MenuItem onClick={() => { handleCloseNotif(); setToastMsg("Opened new order notification"); }}>
              <ListItemText primary="New Order #1042" secondary="2 minutes ago" />
            </MenuItem>
            <MenuItem onClick={() => { handleCloseNotif(); setToastMsg("Opened system update notification"); }}>
              <ListItemText primary="System Update Complete" secondary="1 hour ago" />
            </MenuItem>
            <MenuItem onClick={() => { handleCloseNotif(); setToastMsg("Opened report notification"); }}>
              <ListItemText primary="Weekly Report Ready" secondary="Yesterday" />
            </MenuItem>
          </Menu>

          {/* Settings Button & Menu */}
          <IconButton color="inherit" size="small" onClick={handleOpenSettings}>
            <SettingsOutlinedIcon />
          </IconButton>
          <Menu
            anchorEl={anchorElSettings}
            open={Boolean(anchorElSettings)}
            onClose={handleCloseSettings}
            PaperProps={{ sx: { width: 220, borderRadius: 2, mt: 1 } }}
          >
            <MenuItem onClick={() => { handleCloseSettings(); setToastMsg("Language: English (US)"); }}>
              <ListItemText primary="Language" secondary="English (US)" />
            </MenuItem>
            <MenuItem onClick={() => {
              handleCloseSettings();
              if (setMode) setMode((prev) => (prev === "light" ? "dark" : "light"));
            }}>
              <ListItemText primary="Toggle Theme" secondary={theme.palette.mode === "dark" ? "Dark Mode" : "Light Mode"} />
            </MenuItem>
            <MenuItem onClick={() => { handleCloseSettings(); setToastMsg("Security settings opened"); }}>
              <ListItemIcon><Security fontSize="small" /></ListItemIcon>
              <ListItemText primary="Security" />
            </MenuItem>
          </Menu>

          {/* User Profile Button & Menu */}
          <IconButton color="inherit" size="small" onClick={handleOpenProfile}>
            <Person2OutlinedIcon />
          </IconButton>
          <Menu
            anchorEl={anchorElProfile}
            open={Boolean(anchorElProfile)}
            onClose={handleCloseProfile}
            PaperProps={{ sx: { width: 200, borderRadius: 2, mt: 1 } }}
          >
            <Box px={2} py={1}>
              <ListItemText
                primary="Rania (Admin)"
                secondary="admin@dashboard.com"
                primaryTypographyProps={{ fontWeight: "bold" }}
              />
            </Box>
            <Divider />
            <MenuItem onClick={() => { handleCloseProfile(); setToastMsg("Opened Profile Settings"); }}>
              <ListItemIcon><AccountCircle fontSize="small" /></ListItemIcon>
              <ListItemText primary="My Profile" />
            </MenuItem>
            <MenuItem onClick={() => { handleCloseProfile(); setToastMsg("Logged out successfully"); }}>
              <ListItemIcon><Logout fontSize="small" color="error" /></ListItemIcon>
              <ListItemText primary="Logout" />
            </MenuItem>
          </Menu>
        </Stack>

        {/* Action Toast Feedback */}
        <Snackbar
          open={Boolean(toastMsg)}
          autoHideDuration={2500}
          onClose={() => setToastMsg("")}
          anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        >
          <Alert severity="info" variant="filled" onClose={() => setToastMsg("")}>
            {toastMsg}
          </Alert>
        </Snackbar>
      </Toolbar>
    </AppBar>
  );
}

