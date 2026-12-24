const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const geetaSchema = new mongoose.Schema({
    slok: String,
    hindi: String,
    english: String,
    embedding:{
        type:[Number],
        required: true
    }
});


const Geeta = mongoose.model("Geeta", geetaSchema);
module.exports = Geeta;
