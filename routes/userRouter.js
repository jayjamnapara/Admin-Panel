const { Router } = require('express');
const { home, SignUp, getSignup, login, getlogin, local, logout, LogOut, forgot, forgotPass, verify, verifyOTP, changePass, change, changeProfile, getProfile } = require('../controller/userController');
const { Authware, UserAuth, loginUser, RangeXPass } = require('../middleware/userMiddleware');
const passport = require('passport');
const { passportAuth } = require('../middleware/Passport');

const router = Router();

router.get('/',UserAuth, home);
router.post('/insert', Authware, SignUp);
router.get('/signup', getSignup);
router.post('/login',loginUser,login);
router.post('/local',passport.authenticate("local",{
    successRedirect:'/',
    failureRedirect:'/login',
    failureFlash:true,
}),local);
// Show login page with flash error (GET)
router.get('/login',(req, res) => {
    res.render('login', { error: req.flash('error') });
}, getlogin);
// Correct Current User API Route
router.get('/current-user',(req, res)=>{
    if (req.isAuthenticated()) {
        res.json({
            name: req.user.name,
            email: req.user.email,
            phone: req.user.phone
        });  // sends { name, email, phone }
    } else {
        res.status(401).json({ message: 'Not authenticated' });
    }
});
router.get('/forgot',forgot);
router.post('/forgotpass', forgotPass);
router.get('/verify',verify);
router.post('/verifyotp',verifyOTP);
router.get('/changepass/:id',(req, res)=>{
    res.render('changepass',{id:req.params.id, error: req.flash('error') }) 
},changePass);
router.patch('/changepass/:id',RangeXPass,change);
router.post('/logout',LogOut);

// comment section
// router.post('/login',UserAuth,login);
// router.post('/local',passport.authenticate('local'),local)

module.exports = { router };