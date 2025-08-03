const mongoose = require('mongoose');
  
const productSchema = new mongoose.Schema({
  name: String,
  img:String,
  brand: String,
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'category'
  },
  subCate: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'subCate'
  },
  MRP: Number,
  SellPrice: Number,
  Status: String,
  description: String,
  warrantyInfo: String
});

const product = mongoose.model('products', productSchema);
module.exports = product;
