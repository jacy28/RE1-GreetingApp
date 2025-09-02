import React from "react";

function Greeting({name}){
    const style={
        backgroundColor:"pink",
        padding:"20px",
        textAlign:"center",
        color:"green",
        fontsize:"48px",
        margin:"40px auto",
        width:"fit-content",
        fontWeight:"bold"
    };

    return (
        <div style={style}>Hello, {name}!</div>
    )

}

export default Greeting;