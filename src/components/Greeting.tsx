import {Typography,Box} from "@mui/material";
type GreetingProps={
    name:string;
    age?:number;
};
function Greeting({name,age}:GreetingProps){

    return(
        <Box sx={{mt: 2}}>
            <Typography variant="h5">
                Hello,{name}
            </Typography>
            {age !== undefined &&(
                <Typography variant="body1">
                    you are {age} years old
                </Typography>
            )}
        </Box>
    );
}
export default Greeting;