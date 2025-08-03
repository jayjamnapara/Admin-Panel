const express = require('express');
const {router} = require('./routes/userRouter');
const Cookie = require('cookie-parser');
const session = require('express-session');
const flash = require('connect-flash');
const methodOverRide = require('method-override'); 
const { passportAuth } = require('./middleware/Passport');
const passport = require('passport');
const { pRouter } = require('./routes/proRouter');
const cateRouter = require('./routes/cateRouter');
const subrouter = require('./routes/subRouter');
const { checkReffer, UserAuth } = require('./middleware/userMiddleware');
const { login } = require('./controller/userController');
require('./config/databaseConfig');
const port = 4000;
const app = express();

passportAuth(passport); 

// use cookie
app.use(Cookie());
app.set('view engine', 'ejs');
app.use(express.urlencoded());
app.use(express.json());
app.use(session({
    secret: "Private",
    resave: false,
    saveUninitialized: false,
    cookie:{
        httpOnly: true,
        maxAge: 86400000 // 1 day
    }
}));
app.use(methodOverRide('_method'))
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
app.set('views',__dirname+"/views");
app.use(express.static(__dirname+'/public'));

app.use(router);
app.use('/product',UserAuth,pRouter);
app.use('/Cate',UserAuth,cateRouter);    
app.use('/subCate',UserAuth,subrouter);
app.listen(port, (err)=>{
    if(err){
        console.log(err);
    }
    console.log(`http://localhost:${port}`)
});