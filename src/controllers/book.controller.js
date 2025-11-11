const authorModel = require('../models/author.model');
const bookModel = require('../models/book.model');
const { CustomError } = require('../utils/customError');
const authorExists =  async(authorId)=>{
    const exists = await authorModel.findById(authorId);
    if (!exists)
        throw new CustomError('Author not found', 404);
    return true;
}

module.exports = {
    createBook: async (req, res, next) => {
        try {
            const { author } = req.body;
            await authorExists(author);
            const book = await bookModel.create(req.body);
            res.status(201).json({ success: true, message: 'Book created successfully !', data: book });
        } catch (error) {
            next(error);
        }
    },
    getBookById: async (req, res, next) => {
        try {
            const { id } = req.params;
            const book = await bookModel
            .findOne({ _id: id, isDeleted: false })
            .populate({ path: 'author', select: 'name' });
              if (!book) {
                throw new CustomError('Book not found', 404);
            }
            res.status(200).json({ success: true, message: 'Book retrived successfully !', data: book });
        } catch (error) {
            next(error);
        }
    },
    getAllBooks: async (req, res, next) => {
        try {
            const {size=10,page=1,authorName = ""} = req.query;

            // pagination logic
            const limit = parseInt(size);
            const skip = (parseInt(page)-1)*limit;

            // exclude deleted books
            let query ={isDeleted: false};

           if(authorName.trim() !==""){
                const authors = await authorModel.find({
                    name: { $regex: authorName, $options: "i" } 
                });
                
                // get list of author ids
                const authorIds = authors.map(a => a._id);

                // if no authors found
                if(authorIds.length ===0){
                    return res.status(200).json({
                        success: true,
                        message: 'Books retrived successfully !',
                        data: [],
                        pagination:{
                            total: 0,
                            currentPage: Number(page),
                            totalPages: 0,
                        }
                    });
                }

                // this is filter book belong to authors 
                query.author = { $in: authorIds };
           }

            const books = await bookModel.find(query).populate({
                path:'author',
                select:'name'
            }).skip(skip).limit(limit);

            // total book count and if no books found
            const bookCount = await bookModel.countDocuments(query);
            if(skip>=bookCount){
                throw new CustomError('Page not found',404);
            }

            res.status(200).json({
                success: true,
                message: 'Books retrived successfully !',
                data: books,
                pagination:{
                    total: bookCount,
                    currentPage: Number(page),
                    totalPages: Math.ceil(bookCount/limit),
                }
            })
        } catch (error) {
            next(error);
        }
    },
    updateBookById: async (req, res, next) => {
        try {
            const { id } = req.params;
            const body = req.body;
            const { author = "" } = body;
            if (author != "") {
                await authorExists(author);
            }
            const book = await bookModel.findByIdAndUpdate(id, body, { new: true })
            if (!book) {
                throw new CustomError('Book not found', 404);
            }
            res.status(200).json({ success: true, message: 'Book Updated successfully !', data: book });
        }
        catch (error) {
            next(error)
        }
    },
    deleteBookById: async (req, res, next) => {
        try {
            const { id } = req.params;
            const book = await bookModel.findByIdAndUpdate(id, { isDeleted: true }, { new: true });
            if (!book) {
                throw new CustomError('Book not found', 404);
            }
            res.status(200).json({ success: true, message: 'Book deleted successfully !' });
        }
        catch (error) {
            next(error)
        }
    }
}