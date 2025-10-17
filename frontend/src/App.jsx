import React from "react";
import {ThemeProvider, Container, Typography, Divider, Card} from "@mui/material";
import theme from "./theme"

import CardDemo from "./components/CardDemo";
import ListDemo from "./components/ListDemo";
import AvatarBadge from "./components/AvatarBadgeDemo";
import TableDemo from "./components/TableDemo";
import Accordion from "./components/AccordionDemo";


export default function App(){
  return(
    <ThemeProvider theme={theme}>
      {/* Each section demostrate how to use a components */}
      <Container sx={{py: 4}}>
        <Typography variant="h3" gutterBottom>
          Kurt Angelo Z. Villanea
        </Typography>

        <Divider sx={{my: 4 }}/>
        
          <Container sx={{display: "flex"}}>
              <CardDemo />
                <Container>
                    <ListDemo/>
                  <Divider sx={{my: 4}}/>
                    <AvatarBadge />
                </Container>
          </Container>

          <Divider sx={{my: 4}}/>  
          <TableDemo />
          <Divider sx={{my: 4}}/>  
          <Accordion/>
      </Container> 




          
        

        
        
      
    </ThemeProvider>
  );
}