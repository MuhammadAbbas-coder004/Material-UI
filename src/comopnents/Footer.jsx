import React from 'react';
import { Box, Typography, Container } from '@mui/material';
import { Facebook, Twitter, Instagram } from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';

const Footer = () => {
  return (
    <Box
      sx={{
        backgroundColor: '#1976d2',
        color: 'white',
        py: 6, 
        mt: 5,
        fontFamily: 'sans-serif', 
      }}
    >
      <Container
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          alignItems: 'center'
        }}
      >

        {/* Logo and copyright */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <img 
              src="https://mui.com/static/logo.png" 
              alt="MUI Logo" 
              style={{ height: 30, filter: 'brightness(0) invert(1)' }} // White logo
            />
            <Typography variant="h6">MUI Store</Typography>
          </Box>
          <Typography variant="body2">© 2025 MUI App. All rights reserved.</Typography>
        </Box>

        {/* Navigation links */}
        <Box sx={{ display: 'flex', gap: 3, mt: { xs: 2, md: 0 } }}>
          <RouterLink to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</RouterLink>
          <RouterLink to="/product" style={{ color: 'white', textDecoration: 'none' }}>Products</RouterLink>
          <RouterLink to="/about" style={{ color: 'white', textDecoration: 'none' }}>About</RouterLink>
          <RouterLink to="/contact" style={{ color: 'white', textDecoration: 'none' }}>Contact</RouterLink>
        </Box>

        {/* Social links */}
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', mt: { xs: 2, md: 0 } }}>
          <Typography variant="body2">Follow us:</Typography>
          <Box sx={{ display: 'flex', gap: 1, mt: 1, alignItems: 'center' }}>
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" style={{ color: 'white' }}>
              <Facebook />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={{ color: 'white' }}>
              <Twitter />
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: 'white' }}>
              <Instagram />
            </a>
          </Box>
        </Box>

      </Container>
    </Box>
  );
};

export default Footer;
