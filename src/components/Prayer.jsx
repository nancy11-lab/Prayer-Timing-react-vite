import * as React from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

export default function Prayer({name , time }) {
  return (
    <Card sx={{ maxWidth: "calc(100% - 5px)" }}>
      <CardMedia
        sx={{ height: 140 }}
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIkeGGGFYuYRQ766Dm9-lW1r8RrbDOdrLvqw&s"
        title="green iguana"
      />
      <CardContent sx={{paddingRight : "10px"}} >
        <Typography gutterBottom variant="h4" component="div">
          {name}
        </Typography>
        <Typography variant="h3" sx={{ color: 'text.secondary' }} >
         {time}
        </Typography>
      </CardContent>
      
    </Card>
  );
}

