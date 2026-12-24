const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const vhagbatSchema = new mongoose.Schema({
    slok: String,
    hindi: String,
    english: String,
    embedding:{
        type:[Number],
        required: true
    }
});


const Vhagbat = mongoose.model("Vhagbat", vhagbatSchema);
module.exports = Vhagbat;
