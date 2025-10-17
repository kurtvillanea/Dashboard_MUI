import React from "react";
import { Accordion, AccordionSummary, AccordionDetails, Typography} from "@mui/material";

import  ExpandMoreIcon from "@mui/icons-material/ExpandMore";

// This component renders a simple FAQ section using Material UI's Accordion component
export default function AccordionDemo() {
  return (
    <>
      {/* This first block is an entire, single FAQ item about the RTX 5090. */}
      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
        {/* This Typography component holds the question, which is visible even when the accordion is collapsed. */}
         <Typography>Question 1: What are the key rumored specs of the Nvidia RTX 5090?</Typography>
        </AccordionSummary>

        <AccordionDetails>
          <Typography>
            Material UI is a popular React component library that provides ready-made, customizable UI elements based on Google Material Design for building modern web applications.
          </Typography>
        </AccordionDetails>
      </Accordion>

      {/* This is the second, separate FAQ item about the RTX 5090's target market. */}
      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
        {/* The Typography component for the second question. */}
          <Typography>Question 2: Who is the Nvidia RTX 5090 designed for?</Typography>
        </AccordionSummary>

        {/* The AccordionDetails for the second answer. */}
        <AccordionDetails>
          <Typography>
            This flagship GPU is primarily aimed at **enthusiast PC gamers** seeking the highest frame rates at **4K and 8K resolution**, as well as **professional content creators** and **AI developers** who require maximum performance for rendering, 
            video editing, and machine learning workloads.
          </Typography>
        </AccordionDetails>
      </Accordion>
    </>
  );
}