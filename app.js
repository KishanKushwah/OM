 if(process.env.NODE_ENV != "production"){
     require('dotenv').config();
 }
 console.log(` ${process.env.SECRET}`);

const express = require ("express");
const app = express();
const path = require("path");
const mongoose =require("mongoose");
const OM = require("./models/om.js");
const Geeta = require("./models/geeta.js");
const Divya = require("./models/divya.js");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const session = require("express-session");
const { MongoStore } = require("connect-mongo");
const flash = require("connect-flash");
const { MongoClient } = require("mongodb");


const oms = require("./routes/om.js");


// const MONGO_URL ="mongodb://127.0.0.1:27017/OM";

const dbUrl = process.env.ATLASDB_URL;

main()
   .then(()=>{
    console.log("connected to the om");
   }).catch(err => {
    console.log("catch the err");
   });

async function main() {
  await mongoose.connect(dbUrl);

}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "pubic")));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.engine('ejs', ejsMate);
app.use(express.json());

const store = MongoStore.create({
    mongoUrl: dbUrl,
    crypto: {
        secret: process.env.SECRET,
    },
    touchAfter: 24 * 3600,
});

store.on("error", () => {
    console.log("ERROR in MONGO SESSION STORE", err);
});

const sessionOptions = {
     store,
    secret:  process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    cookie:{
        expires: Date.now()+7*24*60*60*1000,
        maxAge:7*24*60*60*1000,
        httpOnly: true,
    },

};

app.get("/", (req, res) => {
    res.send("Hi, I am root");
});
app.get("/home", (req, res) => {
    res.render("home.ejs");
});
app.get("/atharvedha", (req, res) => {
    res.render("atharveha.ejs");
});
app.get("/navLogin", (req, res) => {
    res.render("navLogin.ejs");
});



app.use(session(sessionOptions));
app.use(flash());

app.use((req, res, next) => {
    res.locals.success = req.flash("success");
   next();
});


app.use("/oms", oms);
// const indexDefinition = {
//     fields: [{
//         type:"vector",
//         path: "embedding",
//         numDimensions:1536,
//         similarity:"cosine",
//     },
//    ],
// };
// async function run(){
//     await mongoose.connect(process.env.MONGO_URL);

//     await Om.collection.createSearchIndex({
//         name:"vector_index",
//         type:"vectorSearch",
//         definition: indexDefinition,
//     });
//     await Geeta.collection.createSearchIndex({
//         name:"vector_index",
//         type:"vectorSearch",
//         definition: indexDefinition,
//     });
//     console.log("Vector indexes created");
//     await mongoose.disconnect();
// }
// run();


// app.use((req,res, next)=>{
//     res.locals.success = req.flash("success");
//     res.locals.error= req.flash("error");
//     next();
// });

// app.get("/demouser", async(req, res)=>{
//     let fakeUser = new User({
//         email: "student@gmail.com",
//         username: "delta-student"
//     });
//      let registeredUser = await User.register(fakeUser, "helloworld");
//     res.send(registeredUser);
// });

app.use((err, req, res, next) => {
    let {status = 500, message = "Some Error Occured"} = err;
    res.status(status).send(message);
});



app.get("/hello", (req,res)=>{
    res.locals.successMsg = req.flash("success");
    res.render("page.ejs", {name:req.session.name});
});

app.listen(8080, ()=>{
        console.log("Server is listening at port 8080");
});