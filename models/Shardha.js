const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const shardhaSchema = new mongoose.Schema({
    slok: String,
    hindi: String,
    english: String,
    embedding:{
        type:[Number],
        required: true
    }
});


const Shardha = mongoose.model("Shardha", shardhaSchema);
module.exports = Shardha;
