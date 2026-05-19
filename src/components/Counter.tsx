import React from "react";
import { Box, Button, Typography } from "@mui/material";
function Counter(){
    const[count,setCount]=React.useState<number>(0);
    return(
        <Box sx={{mt: 2}}>
            <Typography variant="h6">
                Counter:{count}
            </Typography>
            <Button variant="contained" onClick={()=>setCount(count+1)}>
                Increment
            </Button>
        </Box>
    );
}
export default Counter;