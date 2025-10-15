const express=require('express');
const app=express();

app.get('\home',(req,res)=>{
    res.send("This is home page");
});

app.listen(3000,()=>{
    console.log("Server running on http://localhost:3000");
});