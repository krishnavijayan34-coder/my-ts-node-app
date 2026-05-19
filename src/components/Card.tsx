import React from "react";
import {Card,CardContent,Typography} from "@mui/material";
type CardProps = {
    title:string;
    children?:React.ReactNode;
};
function CardComponent({
    title,children}:CardProps) {
    return(
        <Card sx={{mt: 2}}>
            <CardContent>
                <Typography variant="h5">
                    {title}
                </Typography>
                {children}
            </CardContent>
            </Card>
    )
}
export default CardComponent;