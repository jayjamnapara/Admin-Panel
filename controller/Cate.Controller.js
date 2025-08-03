const category = require('../model/CateSchema');
const subCate = require('../model/subCateSchema');

const create = async (req, res) => {
    try {
        if (!req.body.name) {
            return res.status(400).send("Name is required");
        }

        let cat = await category.create(req.body);
        res.status(201).json(cat);
    }
    catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
}

const update = async (req, res) => {
    try {
        let { id } = req.params
        await category.findByIdAndUpdate(id, req.body);
        res.status(200).send('data updated successfully......');
    }
    catch (err) {
        console.log(err)
        res.status(500).send('server error');
    }
}

const updateSubCat = async (req, res) => {
    try {
        let { id } = req.params; // category ID
        let { subName } = req.body; // subCategory Name

        const cat = await category.findById(id);
        if (!cat) return res.status(404).send('Category not found');

        const sub = await subCate.findOne({ name: subName }); // make sure you use the correct model
        if (!sub) return res.status(404).send('SubCategory not found');

        if (!cat.subcategoryID.includes(sub._id)) {
            cat.subcategoryID.push(sub._id);
            await cat.save();
        }

        res.status(200).send('SubCategory updated successfully.');
    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
}

const getSubCat = async (req, res) =>{
    try{
        const data = await category.find({}).populate("subcategoryID")
        res.status(200).send(data)
    }
    catch(err){
        console.error(err)
        res.status(400).send('server error')
    }
}

const getData = async (req, res) => {
    try {
        let data = await category.find({});
        res.send(data)
    }
    catch (err) {
        console.error(err);
        res.status(500).send('server error')
    }
}

const remove = async (req, res) => {
    try {
        let { id } = req.params
        await category.findByIdAndDelete(id);
        res.status(200).send('data deleted successfully........');
    }
    catch (err) {
        console.error(err);
        res.status(500).send('server error')
    }
}

const removeSub = async (req, res) =>{
    let { id } = req.params
    let { subID } = req.body

    try{
        const updateModel = await category.findByIdAndUpdate(
            id,
            { $pull: { subcategoryID: subID } },
            { new : true } 
        ).populate("subcategoryID")

        if(!updateModel){
            return res.status(404).send("Category not found.")
        }

        res.status(200).send("category updated..");
    }
    catch(err){
        console.log(err)
        res.status(500).send("server error")
    }
}

const getPage = (req, res) => {
    res.render('category/Category')
}

module.exports = {
    create,
    getPage,
    update,
    getSubCat,
    getData,
    updateSubCat,
    remove,
    removeSub
}