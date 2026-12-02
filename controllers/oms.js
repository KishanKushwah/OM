
const express = require("express");
const router = express.Router();
const OM = require("../models/om.js");

module.exports.index = async(req, res) => {
 
       try {
           let { search = ""} = req.query;
           let filter = {};
   
           if(search.trim()) {
               let regex = { $regex: search.trim(), $options: "i"};
               filter.$or = [
                  
                   { slok: regex },
                   { hindi: regex },
                   { english: regex }
               ];
           }
   
           let upcomingData = await OM.find(filter);
             await new  Promise((resolve) => setTimeout(resolve, 2000));
           res.render("show", { upcomingData});
       }catch (err) {
           console.error(err);
           res.status(500).send("Server Error");
       }
   };