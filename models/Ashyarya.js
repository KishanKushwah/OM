const mongoose = require("mongoose");
const ashyaryaSchema = new mongoose.Schema({
    slok: String,
    hindi: String,
    english: String,
    embedding:{
        type:[Number],
        required: true
    }
});


const Ashyarya = mongoose.model("Ashyarya", ashyaryaSchema);
module.exports = Ashyarya;
