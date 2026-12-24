const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const dhayanSchema = new mongoose.Schema({
    slok: String,
    hindi: String,
    english: String,
    embedding:{
        type:[Number],
        required: true
    }
});


const Dhayan = mongoose.model("Dhayan", dhayanSchema);
module.exports = Dhayan;
