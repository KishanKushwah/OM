
const express = require("express");
const router = express.Router();
const OM = require("../models/om.js");

module.exports.index = async(req, res) => {
 
    try {
        // Receive search text from HTML form
        let searchText = req.query.q || "";

        // Remove extra spaces
        searchText = searchText.trim();

        // Search database using regex
        let upcomingData = await OM.find({
            name: {
                $regex: searchText,
                $options: "i"
            }
        });

        console.log(searchText);
        console.log(upcomingData);

         await new Promise((resolve) => setTimeout(resolve, 2000));

        // Send matching data to EJS
        res.render("show.ejs", { upcomingData });

    } catch (error) {
        console.log(error);
        res.status(500).send("Error loading data");
    }
}; 