import React from "react";
import {Card, CardContent, CardMedia, Typography, Button, CardActions} from "@mui/material";

// This component displays a product card for the Nvidia RTX 5090 using Material UI components.
export default function CardDemo(){
    return(
        <Card  sx={{maxWidth: 500 }}>
           {/* CardMedia displays the image for the product. */}
            <CardMedia
                component="img"
                height="250"
                image="https://media.overclock3d.net/2024/11/RTX-5090.jpg"
                alt="Sample Product"
            />
            <CardContent>
                {/* Typography for the product title (Nvidia RTX 5090). */}
                <Typography gutterBottom variant="h5">
                    Nvidia RTX 5090
                </Typography>
                {/* Typography for the product description and specifications. */}
                <Typography variant="body2" color="text.secondary">
                    The NVIDIA GeForce RTX 5090 is a high-end graphics card built on the new Blackwell architecture, featuring 21,760 CUDA cores and 32 GB of GDDR7 memory, designed for 4K gaming, AI workloads, and advanced rendering. It delivers massive performance improvements over previous generations with DLSS 4 support, but also requires high power (around 575 W) and strong cooling to run efficiently.
                </Typography>
            </CardContent>
            {/* CardActions holds the buttons, centered at the bottom of the card. */}
            <CardActions sx={{justifyContent: "center"}}>
               {/* The primary action buttons for the card. */}
                <Button variant= "contained" size="small" >Share</Button>
                <Button variant="contained" size="small">Learn more</Button>
            </CardActions>
        </Card>
    );
}