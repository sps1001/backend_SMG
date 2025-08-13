import { configDotenv } from 'dotenv'
configDotenv()
// const express= require('express')
import express from 'express'
const app=express()
const port=process.env.PORT || 3000
import cors from 'cors'
app.use(cors())
app.get(
    '/', (req,res) => {
        res.send("Hey World!")
    }
)

app.get(    
    '/api/first',(req,res)=>{
       const jokes=[
            {
                id:"1",
                title:"joke1",
                content:"This is the first joke"
            },
              {
                id:"2",
                title:"joke2",
                content:"This is the second joke"
            },
              {
                id:"3",
                title:"joke3",
                content:"This is the third joke"
            },
              {
                id:"4",
                title:"joke4",
                content:"This is the fourth joke"
            }
        ]
        // res.send(jokes)
        res.json(jokes)
    })

app.listen(port, ()=>{
    console.log(`Server is running on http://localhost:${port}`)
})