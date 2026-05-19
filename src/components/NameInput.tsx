import React from "react";
import { TextField,Box } from "@mui/material";
function NameInput(){
    function handleChange(e:React.ChangeEvent<HTMLInputElement>
    ){
        console.log(e.target.value);
    }
    return(
        <Box sx={{mt: 2}}>
            <TextField label="Enter Name"
            variant="outlined"
            onChange={handleChange}/>
        </Box>
    );
}
export default NameInput;