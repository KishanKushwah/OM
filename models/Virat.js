const mongoose = require("mongoose");
const viratSchema = new mongoose.Schema({
    slok: String,
    hindi: String,
    english: String,
    embedding:{
        type:[Number],
        required: true
    }
});


const Virat = mongoose.model("Virat", viratSchema);
module.exports = Virat;
