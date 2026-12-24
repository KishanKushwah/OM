const mongoose = require ("mongoose");
const Schema = mongoose.Schema;

const omSchema = new Schema({
    slok: String,
    hindi: String,
    english: String,
      embedding:{
        type:[Number],
        required: true
    }
   
});


const OM = mongoose.model("OM", omSchema);
module.exports = OM;
