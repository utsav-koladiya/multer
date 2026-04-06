const express = require("express")
const port = 9110
const path = require("path")

const app = express()
const db = require("./config/db")
const schema = require("./model/firstSchema")
const multer = require("./middleware/multer")

app.set("view engine","ejs")
app.use(express.urlencoded({extended:true}))
app.use("/",express.static(path.join(__dirname,"uploads")))


// ✅ ADD THIS (EDIT PAGE ROUTE)
app.get("/editData", async (req, res) => {
   console.log("EDIT ROUTE HIT", req.query.id)  // 👈 ADD THIS

   let singleData = await schema.findById(req.query.id)
   res.render("edit", { data: singleData })
})


// HOME
app.get("/",async(req,res)=>{
   let data = await schema.find({})
   res.render("index",{data})
})


// ADD DATA (FIXED)
app.post("/addData",multer,async(req,res)=>{
   console.log(req.file);

   req.body.image = req.file ? req.file.path : ""

   await schema.create(req.body)
   res.redirect("/")
})


// UPDATE (REMOVE DUPLICATE, KEEP ONE)
app.post("/updateData", multer, async (req, res) => {

   let updateData = req.body

   updateData.image = req.file ? req.file.path : req.body.oldImage

   await schema.findByIdAndUpdate(req.body.id, updateData)
   res.redirect("/")
})


// DELETE
app.get("/deleteData", async (req, res) => {
   await schema.findByIdAndDelete(req.query.id)
   res.redirect("/")
})


app.listen(port,(err)=>{
    err ? console.log(err) : console.log("Server started on port :",port);    
})