const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const bhagbatSchema = new mongoose.Schema({
    slok: String,
    hindi: String,
    english: String,
    embedding:{
        type:[Number],
        required: true
    }
});


const Bhagbat = mongoose.model("Bhagbat", bhagbatSchema);
module.exports = Bhagbat;
