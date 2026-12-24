const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const upshangarSchema = new mongoose.Schema({
    slok: String,
    hindi: String,
    english: String,
    embedding:{
        type:[Number],
        required: true
    }
});


const Upshangar = mongoose.model("Upshangar", upshangarSchema);
module.exports = Upshangar;