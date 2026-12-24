const mongoose = require("mongoose");
const paramSchema = new mongoose.Schema({
    slok: String,
    hindi: String,
    english: String,
    embedding:{
        type:[Number],
        required: true
    }
});


const Param = mongoose.model("Param", paramSchema);
module.exports = Param;
