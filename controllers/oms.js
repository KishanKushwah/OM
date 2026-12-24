
const express = require("express");
const router = express.Router();
const OM = require("../models/om.js");

module.exports.index = async(req, res) => {
 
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
         let [ omResults, geetaResults, karmaResults]= await Promise.all([
             OM.find(filter).limit(500),
             Geeta.find(filter).limit(500),
              Karma.find(filter).limit(500),
              Divya.find(filter).limit(500)
         ]);
 
         let upcomingData = [ ...omResults, ...geetaResults, ...karmaResults ];
       
 
         res.render("show", { upcomingData});
     }catch (err) {
         console.error(err);
         res.status(500).send("Server Error");
     }
   };
