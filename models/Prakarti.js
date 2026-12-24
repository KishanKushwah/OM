const mongoose = require("mongoose");
const prakartiSchema = new mongoose.Schema({
    slok: String,
    hindi: String,
    english: String,
    embedding:{
        type:[Number],
        required: true
    }
});


const Prakarti = mongoose.model("Prakarti", prakartiSchema);
module.exports = Prakarti;
