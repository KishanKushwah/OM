const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Karma2Schema = new mongoose.Schema({
    slok: String,
    hindi: String,
    english: String,
    embedding:{
        type:[Number],
        required: true
    }
});


const Karma2 = mongoose.model("Karma2", karma2Schema);
module.exports = Karma2;
