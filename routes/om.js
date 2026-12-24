const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const OM = require("../models/om.js");
const Geeta = require("../models/geeta.js");
const Divya = require("../models/divya.js");
const Param = require("../models/param.js");
const Prakarti = require("../models/prakarti.js");
const Prakarti3 = require("../models/prakarti3.js");
const Prushyatam = require("../models/prushyatam.js");
const Shardha = require("../models/shardha.js");
const Dhayan = require("../models/dhayan.js");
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



router.get("/", async(req, res) => {
    try {
        let { search = ""} = req.query;
        // let search = normalizeHinglish(req.query.search || "");
        let filter = {};

        if(search.trim()) {
            let regex = { $regex: search.trim(), $options: "i"};
            filter.$or = [
               { slok: regex },
               { hindi: regex },
               { english: regex },
               { hinglish: regex }
           ];
        }
       
        // let upcomingData = await OM.find(filter).limit(50);
        let [ omResults, geetaResults,  divyaResults , paramResults, prakartiResults, prakarti3Results, prushyatamResults, shardhaResults, dhayanResults]= await Promise.all([
            OM.find(filter).limit(500),
            Geeta.find(filter).limit(500),
            Divya.find(filter).limit(500),
            Param.find(filter).limit(500),
            Prakarti.find(filter).limit(500),
            Prakarti3.find(filter).limit(500),
            Prushyatam.find(filter).limit(500),
            Shardha.find(filter).limit(500),
            Dhayan.find(filter).limit(500)
        ]);

        let upcomingData = [ ...omResults, ...geetaResults , ...divyaResults , ...paramResults, ... prakartiResults, ...prakarti3Results, ...prushyatamResults, ... shardhaResults, ...dhayanResults];
      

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


module.exports = router;