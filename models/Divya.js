const mongoose = require("mongoose");
const divyaSchema = new mongoose.Schema({
    slok: String,
    hindi: String,
    english: String,
    embedding:{
        type:[Number],
        required: true
    }
});


const Divya = mongoose.model("Divya", divyaSchema);
module.exports = Divya;
