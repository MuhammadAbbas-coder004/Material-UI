import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useNavigate } from 'react-router-dom';

function MediaCard({image,title, category,description,price,id}) {
  const navigate = useNavigate();
  return (
    <Card sx={{ display: 'flex', flexDirection: 'column', width: 300, m: 1, boxShadow: 3 }}>
      <CardMedia
        component="img"
        sx={{ height: 200, objectFit: 'contain' }}
        image={image}
        title={title}
      />
      <CardContent>
        <Typography gutterBottom variant="h6" component="div">
          {category}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {description.length > 50 ? description.slice(0,50)+'...' : description}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" variant="contained" color="primary">Buy Now ${price}</Button>
        <Button size="small" onClick={() => navigate(`/singleproduct/${id}`)}>Learn More</Button>
      </CardActions>
    </Card>
  );
}

export default MediaCard;
