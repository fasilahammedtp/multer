import express from "express";
import multer from "multer";

const app=express();

const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"./")
    },
    filename:(req,file,cb)=>{
        cb(null,Date.now()+"-"+file.originalname)
    }
})

const upload=multer({storage})

app.post("/upload",upload.single("image"),(req,res)=>{
    res.json({
        message:"File uploaded",
        file:req.file
    })
})


app.listen(3000,()=>{
    console.log("Server running at port 3000");
    
})