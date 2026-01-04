import React from 'react';
import { NavLink } from 'react-router-dom';
import { Drawer, List, ListItem, ListItemText, Toolbar, Box } from '@mui/material';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 240,
        flexShrink: 0,
       [`& .MuiDrawer-paper`]: {
          width: 240,
          boxSizing: 'border-box',
          backgroundColor: '#100f0fff',
          color: 'white',
        },
      }}
    >
      <Toolbar />
      <Box sx={{ overflow: 'auto' }}>
        <List>
         <ListItem button component={NavLink} to="/" className={({ isActive }) => (isActive ? 'active-link' : '')}>
            <ListItemText primary="Dashboard" />
          </ListItem>
          <ListItem button component={NavLink} to="/analytics" className={({ isActive }) => (isActive ? 'active-link' : '')}>
            <ListItemText primary="Analytics" />
          </ListItem>
           <ListItem button component={NavLink} to="/settings" className={({ isActive }) => (isActive ? 'active-link' : '')}>
            <ListItemText primary="Settings" />
          </ListItem>
        </List>
      </Box>
    </Drawer>
  );
};

export default Sidebar;