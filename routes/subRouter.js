const { Router } = require('express');
const { create, remove, getData, getForm, getpage, update } = require('../controller/sub.Controller');

const subrouter = Router();

subrouter.post('/create', create);
subrouter.get('/create',getForm);
subrouter.delete('/delete/:id', remove);
subrouter.patch('/update/:id', update);
subrouter.get('/get',getData);
subrouter.get('/',getpage);
// subrouter.patch('/update/:id',update)

module.exports = subrouter