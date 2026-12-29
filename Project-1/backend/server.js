import express from 'express'

const port = 3000 ;
const app = express() ;
const user = {
    'id' : 101 ,
    'name' : 'Chandan' ,
    'Section' : 'CSE-16'
}
app.get('/data' , (req,res)=>{
    console.log(user) ;
}) ;
app.listen(port , ()=>{
    console.log(`port is running on ${port}`) ;
}) ;