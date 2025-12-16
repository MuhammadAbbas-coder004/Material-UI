import React, { useEffect, useState } from 'react';
import { Box, Typography, LinearProgress, Alert, AlertTitle } from '@mui/material';
import MediaCard from '../Card';
import Carousel from '../Carousel';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [showLoader, setShowLoader] = useState(() => {
    return localStorage.getItem('homeLoaderShown') !== 'true';
  });

  useEffect(() => {
    fetch('https://dummyjson.com/products?limit=15')
      .then((res) => res.json())
      .then((res) => {
        setProducts(res.products)
      })
      .catch(() => {
        setError(true)
      })
      .finally(() => {
        setLoading(false)
      });
  }, []);

  useEffect(() => {
    if (!showLoader) return;
    localStorage.setItem('homeLoaderShown', 'true');
  }, [showLoader]);

  if (loading && showLoader) {
    return (
      <Box
        sx={{
          height: '100vh',
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
          backgroundColor: '#f5f5f5',
        }}
      >
        <LinearProgress sx={{ width: '50%', borderRadius: 1, mb: 2 }} />
        <Typography variant="h6" sx={{ fontFamily: 'sans-serif', mt: 2 }}>
          Loading, please wait...
        </Typography>
      </Box>
    );
  }

  return (
    <>
      {error && (
        <Alert severity="error" sx={{ mt: 5 }}>
          <AlertTitle>Something went wrong</AlertTitle>
          Check your internet connection
        </Alert>
      )}

      <Carousel />

      <Typography
        variant="h4"
        sx={{ textAlign: 'center', my: 3, fontFamily: 'sans-serif' }}
      >
        Featured Products
      </Typography>

      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: 10,
          p: 2,
        }}
      >
        {products.map(item => (
          <Box key={item.id} sx={{ flex: '1 1 calc(25% - 24px)', maxWidth: 300 }}>
            <MediaCard
              image={item.images[0]}
              title={item.title}
              category={item.category}
              description={item.description}
              price={item.price}
              id={item.id}
            />
          </Box>
        ))}
      </Box>
    </>
  );
};

export default Home;
