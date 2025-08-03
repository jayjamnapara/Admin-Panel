const mongoose = require('mongoose');

const subCateSchema = new mongoose.Schema({
    name:{ type:String, required: true, unique: true }
})

const subCate = mongoose.model('subCate', subCateSchema);
module.exports = subCate