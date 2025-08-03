const subCate = require('../model/subCateSchema');

const create = async (req, res) => {
    try {
        await subCate.create(req.body);
        // alert('data successfully added in database.');
        res.send('data sent in Database');
    }
    catch (err) {
        console.error(err);
        res.status(500).send('server error')
    }
}

const getForm = (req, res) => {
    res.render('subCategory/createSubCat');
}

const remove = async (req, res) => {
    let { id } = req.params
    try {
        await subCate.findByIdAndDelete(id);
        // alert('data deleted successfully....');
        res.redirect('/subCate/get')
    }
    catch (err) {
        console.log(err)
        res.status(500).send('server error')
    }
}

const update = async (req, res) => {
    try {
        let { id } = req.params
        let subcate = await subCate.findByIdAndUpdate(id, req.body)
        res.status(200).send(subcate);
    }
    catch (err) {
        console.error(err)
        res.status(500).send('server error')
    }
}

const getData = async (req, res) => {
    try {
        let subCat = await subCate.find({});
        res.status(201).send(subCat);
    }
    catch (err) {
        console.error(err)
        res.status(500).send('server error')
    }
}

const getpage = (req, res) => {
    res.render('subCategory/subCategory')
}

module.exports = {
    create,
    getForm,
    remove,
    update,
    getData,
    getpage
}