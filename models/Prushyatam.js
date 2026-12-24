const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const prushyatamSchema = new mongoose.Schema({
    slok: String,
    hindi: String,
    english: String,
    embedding:{
        type:[Number],
        required: true
    }
});


const Prushyatam = mongoose.model("Prushyatam", prushyatamSchema);
module.exports = Prushyatam;
