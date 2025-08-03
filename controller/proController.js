const product = require('../model/proSchema');
const category = require('../model/CateSchema');
const subCate = require('../model/subCateSchema');

const home = async (req, res) => {
    try {
        let productData = await product.find().populate("category").populate("subCate")
        res.send(productData);
    }
    catch (err) {
        console.error(err);
        res.status(500).send("server error")
    }
}

const create = async (req, res) => {
    try {
        let productData = await product.create(req.body);
        res.send(productData)
    }
    catch (err) {
        console.error(err);
        res.status(500).send("server error");
    }
}

const remove = async (req, res) => {
    try {
        let { id } = req.params
        await product.findByIdAndDelete(id)
        res.send('data delete from database');
    }
    catch (err) {
        console.error(err)
        res.status(500).send("server error")
    }
}

const update = async (req, res) => {
    try{
        const { id } = req.params
        await product.findByIdAndUpdate(id, req.body);
        res.status(200).send('Data updated successfully.........')
    }
    catch(err){
        console.error(err);
        res.send(500).send("server error")
    }
}

const getPage = (req, res) => {
    try {
        res.render('Product');
    }
    catch (err) {
        console.error(err)
        res.status(404).send("Product Page is not Found....")
    }
}

const getCategory = async (req, res) => {
    try {
        const cate = await category.find({})
        res.status(200).send(cate)
    }
    catch (err) {
        console.error(err)
        res.status(500).send('server error.')
    }
}

const getsubCate = async (req, res) =>{
    try{
        const { id } = req.params
        const Cate = await category.findById(id).populate("subcategoryID")
        res.status(200).send(Cate)
    }
    catch(err){
        console.log(err)
        res.status(500).send('server Error')
    }
} 

module.exports = {
    home,
    create,
    remove,
    update,
    getPage,
    getCategory,
    getsubCate
}