const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/Users');

const db = mongoose.connection;

db.on('connected', (err)=>{
    if(err){
        console.log('DataBase is not connected......');
    }
    console.log('DataBase is connected....');
});

module.exports = db;