import { Box, Typography, Alert, AlertTitle, LinearProgress } from '@mui/material';
import React, { useEffect, useState } from 'react';
import MediaCard from '../Card';

const Product = () => {
  const [product, setproduct] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
    fetch('https://dummyjson.com/products?limit=150')
      .then((res) => res.json())
      .then((res) => {
        setproduct(res.products); 
        console.log(res.products);
      })
      .catch((err) => {
        setError(true);
        console.log(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <>
      {error && (
        <Alert severity="error">
          <AlertTitle>Something went wrong</AlertTitle>
          Check your internet connection
        </Alert>
      )}

      {loading && (
        <Box sx={{ 
         height: '90vh',
         display: 'flex', 
         justifyContent: 'center', 
         alignItems: 'center' }}>
          <LinearProgress enableTrackSlot size="3rem" />
        </Box>
      )}


      <Typography 
        variant="h4" 
        sx={{ 
          textAlign: 'center', 
          my: 3, 
          fontFamily: 'sans-serif',
          py: 2,
        }}
      >
        Our Products
      </Typography>

      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: 10, 
          p: 2
        }}
      >
        {product.map((item) => (
          <Box key={item.id} sx={{ 
            flex: '1 1 calc(25% - 24px)', 
            maxWidth: 300 }}>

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

export default Product;
