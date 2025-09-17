import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './src/db/connectDB.js'
import Category from './src/models/model.category.js'
import Note from './src/models/model.notes.js'

const app = express()
app.use(cors({origin : "http://localhost:5173"}))
app.use(express.json())

app.get("/",async(req,res)=>{
 connectDB()
res.send("hello world")
})

app.get("/api/categories",async(req,res)=>{
    const categories = await Category.find()
    res.json(categories)
})

app.post("/api/categories", async(req,res)=>{
        if (!req.body) {
            return res.status(400).json({ error: "Request body is missing or not parsed as JSON" });
        }
        const { name } = req.body;
        if (!name) {
            return res.status(400).json({ error: "'name' field is required in request body" });
        }
        const category = new Category({ name });
        await category.save();
        res.json(category);
})

app.delete("/api/categories/:id", async(req,res)=>{
    const _id = req.params.id
    if(!_id){
        res.send({"error":"id is not given"})
    }
    await Category.findByIdAndDelete(_id)
    res.send({"mess" : "category deleted"})
})

app.get("/api/categories/notes/:name",async(req,res)=>{
    const categoryName = req.params.name;
    // const category = await Category.find({categoryName}) 
    const notes = await Note.find({ category: categoryName });
    res.json(notes)
})
app.post("/api/categories/notes/:name", async(req,res)=>{
    const categoryName = req.params.name;
    const category = await Category.find({categoryName}) 
    if(!category){res.json({"error" : "category not avilable"})}
    const notes =  new Note({text: req.body.text, category: categoryName})
    await notes.save()
    res.json(notes)
})
app.delete("/api/categories/notes/:_id", async(req,res)=>{
    const {_id} = req.params
    const del = await Note.findByIdAndDelete(_id)
    res.send({"mess":del})
})

app.listen(process.env.PORT,()=>{
    connectDB()
    console.log(`the server is running on port ${process.env.PORT}`)
    console.log(`http://localhost:5173/api`)
})