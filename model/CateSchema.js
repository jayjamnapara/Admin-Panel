const mongoose = require('mongoose');

const CateSchema = new mongoose.Schema({
    name:String,
    subcategoryID:[{
        type: mongoose.Schema.Types.ObjectId, ref:"subCate"
    }]
})

const category = mongoose.model('category', CateSchema);
module.exports = category;