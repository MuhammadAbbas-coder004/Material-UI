import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Card, CardMedia, CardContent, CardActions, Typography, Button, 
        Box, CircularProgress, Alert, AlertTitle } from '@mui/material';

function Singleproduct() {
  const { id } = useParams(); 
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((res) => {
        setProduct(res)
      })
      .catch((err) => {
        setError(true);
      })
      .finally(() => {
        setLoading(false)
      });
  }, [id]); 

  if (loading) {
    return (
      <Box sx={{ display:'flex', justifyContent:'center', 
      alignItems:'center', height:'60vh' }}>
        <CircularProgress size="3rem" />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mt: 5 }}>
        <AlertTitle>Something went wrong</AlertTitle>
        Unable to load product. Please try again.
      </Alert>
    );
  }

  if (!product) {
    return (
      <Typography variant="h5" sx={{ textAlign: 'center', mt: 5 }}>
        Product not found!
      </Typography>
    );
  }

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5, px: 2 }}>
      <Card
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' }, 
          maxWidth: 900,
          boxShadow: 3,
          minHeight: 360,
        }}
        key={product.id}
      >
        <CardMedia
          component="img"
          sx={{
            width: { xs: '100%', sm: 300 },
            objectFit: 'contain',
            p: 2
          }}
          image={product.images ? product.images[0] : product.thumbnail}
          alt={product.title}
        />


        <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, p: 2, justifyContent: 'space-between' }}>
          <CardContent sx={{ flex: '1 0 auto' }}>
            <Typography gutterBottom variant="h4">{product.title}</Typography>
            <Typography variant="body1" color="text.secondary">
              {product.description}
            </Typography>
          </CardContent>

          <CardActions sx={{ pt: 0 }}>
            <Button size="small" variant="contained" color="primary">
              Buy Now ${product.price}
            </Button>
          </CardActions>
        </Box>
      </Card>
    </Box>
  );
}

export default Singleproduct;
