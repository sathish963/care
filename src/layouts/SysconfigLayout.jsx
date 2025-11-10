import React, { useState } from 'react';
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  Avatar,
  Menu,
  MenuItem,
  Divider
} from '@mui/material';
import {
  Menu as MenuIcon,
  ExpandLess,
  ExpandMore,
  Dashboard as DashboardIcon,
  AccountTree as AccountTreeIcon,
  ManageAccounts as ManageAccountsIcon,
  Checklist as ChecklistIcon,
  Favorite as FavoriteIcon,
  LocationOn as LocationOnIcon,
  Notifications as NotificationsIcon,
  Policy as PolicyIcon,
  Tune as TuneIcon,
  Logout as LogoutIcon
} from '@mui/icons-material';
import { useNavigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const drawerWidth = 280;

// Navigation configuration with parent-child structure
const navigationConfig = [
  {
    key: 'dashboard',
    label: 'Dashboard',
    icon: <DashboardIcon />,
    route: '/sysadmin',
    children: []
  },
  {
    key: 'institutional_blueprint',
    label: 'Institutional Blueprint',
    icon: <AccountTreeIcon />,
    children: [
      { label: 'Organizations', route: '/sysconfig/blueprint/organizations' },
      { label: 'Facilities', route: '/sysconfig/blueprint/facilities' },
      { label: 'Departments', route: '/sysconfig/blueprint/departments' },
      { label: 'Specialties', route: '/sysconfig/blueprint/specialties' },
      { label: 'Service Zones', route: '/sysconfig/blueprint/service-zones' }
    ]
  },
  {
    key: 'users_roles',
    label: 'Users & Roles',
    icon: <ManageAccountsIcon />,
    children: [
      { label: 'Users', route: '/sysconfig/users' },
      { label: 'Roles', route: '/sysconfig/roles' },
      { label: 'Role–Permissions', route: '/sysconfig/role-permissions' }
    ]
  },
  {
    key: 'visit_settings',
    label: 'Visit & Care Settings',
    icon: <ChecklistIcon />,
    children: [
      { label: 'Visit Types', route: '/sysconfig/visits/types' },
      { label: 'Checklist Templates', route: '/sysconfig/visits/checklists' },
      { label: 'CarePlan Task Mapping', route: '/sysconfig/careplan/mapping' },
      { label: 'Escalation Rules', route: '/sysconfig/escalation-rules' }
    ]
  },
  {
    key: 'clinical_settings',
    label: 'Clinical & Vitals',
    icon: <FavoriteIcon />,
    children: [
      { label: 'Vitals Config', route: '/sysconfig/vitals' }
    ]
  },
  {
    key: 'evv_settings',
    label: 'EVV / Location',
    icon: <LocationOnIcon />,
    children: [
      { label: 'EVV Settings', route: '/sysconfig/evv' },
      { label: 'Service Zones (Geo)', route: '/sysconfig/blueprint/service-zones' }
    ]
  },
  {
    key: 'notifications',
    label: 'Alerts & Notifications',
    icon: <NotificationsIcon />,
    children: [
      { label: 'Templates', route: '/sysconfig/notifications/templates' },
      { label: 'Alert Thresholds', route: '/sysconfig/notifications/thresholds' }
    ]
  },
  {
    key: 'audit',
    label: 'Audit & Compliance',
    icon: <PolicyIcon />,
    children: [
      { label: 'Audit Logs', route: '/sysconfig/audit/logs' }
    ]
  },
  {
    key: 'masters',
    label: 'Master Data',
    icon: <TuneIcon />,
    children: [
      { label: 'Master Data Manager', route: '/sysconfig/masters' }
    ]
  }
];

function SysconfigLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState({});
  const [anchorEl, setAnchorEl] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleMenuClick = (key) => {
    setExpandedMenus(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleNavigate = (route) => {
    navigate(route);
    if (mobileOpen) {
      setMobileOpen(false);
    }
  };

  const handleProfileMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (route) => location.pathname === route;

  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Logo/Brand */}
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
        <img 
          src="/assets/images/logos/Healthnable.png" 
          alt="Healthnable" 
          style={{ height: 40 }}
        />
        <Typography variant="h6" sx={{ fontWeight: 600, color: '#00bcd4' }}>
          SysConfig
        </Typography>
      </Box>

      <Divider />

      {/* Navigation Menu */}
      <List sx={{ flexGrow: 1, overflowY: 'auto', pt: 1 }}>
        {navigationConfig.map((item) => (
          <Box key={item.key}>
            {/* Parent Menu Item */}
            <ListItem disablePadding>
              <ListItemButton
                onClick={() => item.children.length > 0 
                  ? handleMenuClick(item.key)
                  : handleNavigate(item.route)
                }
                selected={item.route && isActive(item.route)}
                sx={{
                  '&.Mui-selected': {
                    backgroundColor: 'rgba(0, 188, 212, 0.1)',
                    borderRight: '3px solid #00bcd4'
                  }
                }}
              >
                <ListItemIcon sx={{ color: isActive(item.route) ? '#00bcd4' : 'inherit' }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.label} />
                {item.children.length > 0 && (
                  expandedMenus[item.key] ? <ExpandLess /> : <ExpandMore />
                )}
              </ListItemButton>
            </ListItem>

            {/* Child Menu Items */}
            {item.children.length > 0 && (
              <Collapse in={expandedMenus[item.key]} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                  {item.children.map((child, idx) => (
                    <ListItemButton
                      key={idx}
                      sx={{ pl: 4 }}
                      onClick={() => handleNavigate(child.route)}
                      selected={isActive(child.route)}
                    >
                      <ListItemText 
                        primary={child.label}
                        primaryTypographyProps={{
                          fontSize: '0.875rem',
                          color: isActive(child.route) ? '#00bcd4' : 'text.secondary'
                        }}
                      />
                    </ListItemButton>
                  ))}
                </List>
              </Collapse>
            )}
          </Box>
        ))}
      </List>

      <Divider />

      {/* User Info */}
      <Box sx={{ p: 2 }}>
        <Typography variant="caption" color="text.secondary">
          Logged in as
        </Typography>
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          {user?.username || 'User'}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {user?.role || 'Admin'}
        </Typography>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {/* App Bar */}
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          backgroundColor: '#fff',
          color: '#333',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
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
          
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1, color: '#333' }}>
            Healthnable Homecare - System Configuration
          </Typography>

          {/* User Profile Menu */}
          <IconButton onClick={handleProfileMenu} sx={{ ml: 2 }}>
            <Avatar sx={{ bgcolor: '#00bcd4', width: 36, height: 36 }}>
              {user?.username?.charAt(0).toUpperCase() || 'U'}
            </Avatar>
          </IconButton>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleProfileClose}
          >
            <MenuItem disabled>
              <Typography variant="body2">{user?.email}</Typography>
            </MenuItem>
            <Divider />
            <MenuItem onClick={handleLogout}>
              <ListItemIcon>
                <LogoutIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>Logout</ListItemText>
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* Sidebar Drawer */}
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
      >
        {/* Mobile drawer */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth }
          }}
        >
          {drawer}
        </Drawer>

        {/* Desktop drawer */}
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': { 
              boxSizing: 'border-box', 
              width: drawerWidth,
              borderRight: '1px solid rgba(0,0,0,0.12)'
            }
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          mt: 8,
          backgroundColor: '#f5f5f5',
          minHeight: '100vh'
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
}

export default SysconfigLayout;