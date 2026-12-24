const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const karmaSchema = new mongoose.Schema( {
    slok: String,
    hindi: String,
    english: String,
    embedding:{
        type:[Number],
        required: true
    }
});


const Karma = mongoose.model("Karma", karmaSchema);
module.exports = Karma;
