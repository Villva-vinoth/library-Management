const authorModel = require('../models/author.model');
const { CustomError } = require('../utils/customError');

module.exports = {
    createAuthor: async (req, res, next) => {
        try {
            const author = await authorModel.create(req.body);
            res.status(201).json({ success: true, message: 'Author created successfully !', data: author });
        } catch (error) {
            next(error);
        }
    },

    getAuthorById: async (req, res, next) => {
        try {
            const { id } = req.params;
            const author = await authorModel.findById(id);
            if (!author) {
                throw new CustomError('Author not found',404);
            }
            res.status(200).json({ success: true, message: 'Author retrived successfully !', data: author });
        } catch (error) {
            next(error);
        }
    },
    getAllAuthors: async (req, res, next) => {
        try {
            const authors = await authorModel.find();
            res.status(200).json({
                success: true,
                message: 'Authors retrived successfully !',
                data: authors
            })
        } catch (error) {
            next(error);
        }
    },
}