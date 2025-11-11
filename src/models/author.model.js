const mongoose = require('mongoose');

const authorSchema = new mongoose.Schema({
    name:{
        type: String,
        required:true,
    },
    bio:{
        type: String,
    },
    birthYear :{
        type: Number,
    }
} ,{timestamps:true});

const authorModel = mongoose.model('Author',authorSchema);

module.exports = authorModel;