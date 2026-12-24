const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const deviSchema = new mongoose.Schema({
    slok: String,
    hindi: String,
    english: String,
    embedding:{
        type:[Number],
        required: true
    }
});


const Devi = mongoose.model("Devi", deviSchema);
module.exports = Devi;
