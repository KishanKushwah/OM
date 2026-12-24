const mongoose = require("mongoose");
const prakarti3Schema = new mongoose.Schema({
    slok: String,
    hindi: String,
    english: String,
    embedding:{
        type:[Number],
        required: true
    }
});


const Prakarti3 = mongoose.model("Prakarti3", prakarti3Schema);
module.exports = Prakarti3;
