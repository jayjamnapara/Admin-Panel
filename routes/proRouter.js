const prouter = require('express');
const { home, create, remove, update, getPage, getCategory, getsubCate } = require('../controller/proController');

const pRouter = prouter();

pRouter.get('/get',home);
pRouter.post('/create',create);
pRouter.delete('/delete/:id', remove);
pRouter.patch('/update/:id', update);
pRouter.get('/', getPage);
pRouter.get('/getCate',getCategory);
pRouter.get('/getsubCate/:id',getsubCate)

module.exports = { pRouter }