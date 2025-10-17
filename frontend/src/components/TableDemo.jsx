import React from "react";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, TablePagination} from "@mui/material";

// This component displays a basic Material UI table with sorting and pagination features.
export default function TableDemo(){
    const [page, setPage] = React.useState(0);
    const [rowsPerPage, setrowsPerPage] = React.useState(5);

    // The data array containing objects for each row (name and role).
    const row = [
        { name: "Nami", role: "Printed Circuit Board"},
        { name: "Usopp", role: "Firmware Engineer"},
        { name: "Tony Tony Chopper", role:"Thermal Engineer Leader"},
        { name: "Nico Robin –", role: "Electrical Engineer"},
        { name: "Franky", role: "Product Manager"},
        { name: "Brook", role: "Manufacturing Technician"}
    ];

    // Sorts the data array alphabetically by the 'name' property. 
    // This is done once when the component renders.
    const sortedName = row.sort((a,b) => a.name.localeCompare(b.name));
      
    const handleChangePage = (e, newPage) => setPage(newPage);
    const handleChangeRowsPerPage = (e) => {
        setrowsPerPage(parseInt(e.target.value, 10));
        setPage(0);
    };
    
    return(
        // Paper is a basic container for a clean, elevated look (like a sheet of paper).
        <Paper>
            <TableContainer>
                <Table>
                    <TableHead>
                        <TableRow sx={{bgcolor: "blue.main"}}>
                            <TableCell sx={{}}>Name</TableCell>
                            <TableCell>Role</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {sortedName.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row, i) => (
                            <TableRow>
                                <TableCell>{row.name}</TableCell>
                                <TableCell>{row.role}</TableCell>
                            </TableRow>
                        ))}
                        
                    </TableBody>
                </Table>
            </TableContainer>
              {/* TablePagination provides controls for navigating between pages and changing rows per page. */}
            <TablePagination
              component="div"
              count={row.length}
              page={page}
              rowsPerPage={rowsPerPage}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
            />

        </Paper>

    );
}