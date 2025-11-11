const router = require('express').Router();
const {createBook,getBookById,getAllBooks,updateBookById,deleteBookById} = require('../controllers/book.controller');
const {bookValidation} = require('../validation/book.validation');
const {validationHandler} = require('../middleware/validate')
router.post('/create',validationHandler(bookValidation),createBook);
router.get('/getById/:id',getBookById);
router.get('/getAll',getAllBooks)
router.patch('/updateById/:id',updateBookById);
router.delete('/deleteById/:id',deleteBookById);


module.exports = router;