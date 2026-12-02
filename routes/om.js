const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const OM = require("../models/om.js");
const omController = require("../controllers/oms.js");
const multer  = require('multer')
const { storage } =require("../cloudConfig.js");
const upload = multer({ storage });
const { spawn } = require("child_process");
const path = require("path");





//index route
// router.get("/", wrapAsync(omController.index));

router.post("/name", async(req,res)=>{
    let {name} = req.body;
    console.log(name);
    let upcomingData = await OM.find({name:name});
    console.log(upcomingData);
    req.flash("success", "New Request received");
    res.render("show.ejs", { upcomingData });
    
});
router.post("/name", upload.single('uploaded_file'), (req, res) => {
    res.send(req.file);
});

// router.get("/", async(req, res)=>{
//    try{
//     let { name } = req.query;
//     console.log(name);
//     let upcomingData = await  OM.find({
//             name: {
//                 $regex: searchText,
//                 $options: "i"
//             }
//         });
//     console.log(upcomingData);
//     res.render("show.ejs", { upcomingData });
//     }catch(err){
//     console.error(err);
//     res.status(500).send("Error loading data");
//    }
// });

// router.get("/", async (req, res) => {
//     try {
//         // Receive search text from HTML form
//         let searchText = req.query.q || "";

//         // Remove extra spaces
//         searchText = searchText.trim();

//         // Search database using regex
//         let upcomingData = await OM.find({
//             name: {
//                 $regex: searchText,
//                 $options: "i"
//             }
//         });

//         console.log(searchText);
//         console.log(upcomingData);
//         //wait 2 seconds 
//         await new Promise((resolve) => setTimeout(resolve, 2000));

//         // Send matching data to EJS
//         res.render("show.ejs", { upcomingData });

//     } catch (error) {
//         console.log(error);
//         res.status(500).send("Error loading data");
//     }
// });

router.get("/", async(req, res) => {
    try {
        let { search = ""} = req.query;
        let filter = {};

        if(search.trim()) {
            let regex = { $regex: search.trim(), $options: "i"};
            filter.$or = [
                
                { slok: regex },
                { hindi: regex },
                { english: regex}
            ];
        }

        let upcomingData = await OM.find(filter);
        await new  Promise((resolve) => setTimeout(resolve, 2000));

        res.render("show", { upcomingData});
    }catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
});
router.get("/run-cpp", (req, res) => {
    // Receive query from HTML
    const query = req.query.q || "";

    // Execute C++ program
    const cpp = spawn(
        path.join(__dirname, "../main.exe"),
        [],
        { cwd: __dirname }
    );

    let output = "";

    // Send query to C++
    cpp.stdin.write(query + "\n");
    cpp.stdin.end();

    // Receive output from C++
    cpp.stdout.on("data", (data) => {
        output += data.toString();
    });

    // Handle errors
    cpp.stderr.on("data", (data) => {
        console.error(data.toString());
    });

    // When C++ finishes
    cpp.on("close", () => {
        res.send(output);
    });
});
// router.get("/", async (req, res) => {
//     try {
//         let searchText = req.query.q;

//         let  results = await OM.find({
//             name: {
//                 $regex: searchText,
//                 $options: "i"
//             }
//         });
//     res.render("show.ejs", { upcomingData });

//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// });


module.exports = router;