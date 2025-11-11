const router = require('express').Router();
const {createAuthor,getAuthorById,getAllAuthors} = require('../controllers/author.controller');
const { validationHandler } = require('../middleware/validate');
const { authorValidation } = require('../validation/author.validation');

router.post('/create',validationHandler(authorValidation),createAuthor);
router.get('/getById/:id',getAuthorById);
router.get('/getAll',getAllAuthors);

module.exports = router;