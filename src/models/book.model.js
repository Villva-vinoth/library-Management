const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title :{
        type: String,
        required:true,
    },
    genre:{
        type:String,
    },
    publishedYear :{
        type:Number,
    },
    author:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'Author',
        required:true,
    },
    isDeleted: { type: Boolean, default: false },

},{timestamps:true});

const bookModel = mongoose.model('book',bookSchema)

module.exports = bookModel;