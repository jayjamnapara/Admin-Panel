const { Router } =require('express');
const { create, update, getData, remove, getPage, updateSubCat, getSubCat, removeSub } = require('../controller/Cate.Controller');
const { Authware } = require('../middleware/userMiddleware');

const cateRouter = Router();

cateRouter.get('/',getPage);
cateRouter.post('/create', create);
cateRouter.get('/get',getSubCat);
// cateRouter.get('/getSubCate',getSubCat);
cateRouter.delete('/delete/:id',remove);
cateRouter.patch('/update/:id', update);
cateRouter.patch('/updateSub/:id', updateSubCat);
cateRouter.patch('/removesub/:id', removeSub);


module.exports = cateRouter;