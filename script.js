const express = require('express');
const app = express();
const path = require("path");
const fs= require("fs");



app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.set("view engine","ejs");

app.use(express.static(path.join(__dirname,"public")));


app.get("/",function(req,res){
    fs.readdir("./files",function(err,files){
        res.render("index", {files:files});
    });
});

app.get(["/files/:filename"],(req,res)=>{
    const filepath= path.join(__dirname,"files",req.params.filename)
    fs.readFile(filepath,"utf-8",function(err,filedata){
        res.render("show", {filename:req.params.filename ,filedata: filedata})
    })
})

app.post("/create",function(req,res){
    fs.writeFile(`./files/${req.body.title.split(' ').join('')}.txt`,req.body.detail,function(err){
        res.redirect("/")

    })
})
    

app.listen(3000,()=>{
    console.log("running")
});

   