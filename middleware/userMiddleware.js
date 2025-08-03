const Authware = (req, res, next) => {
    const { name, email, phone, password } = req.body;

    let passwordRange = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{6,}$/;

    if (!name || !email || !phone || !passwordRange.test(password)) {
        console.error('password must have:one special charater, one capital charater, one small, one number, and be aleast 6 charater...');
        return res.status(400).send("Data is not valid");
    }
    next();
};

const loginUser = (req, res, next) =>{
    const { logged } = req.cookies
    if(logged){
        // If user is already logged in, proceed to next middleware or route
        return next();
    }
    else{
        // If not logged in, redirect to login page or send unauthorized response
        return res.status(400).send('Unauthorized. Please log in.')
    }
}

const UserAuth = (req, res, next) => {
    console.log("Cookies:", req.cookies); // check if cookie is exist 
    console.log("Authenticated:", req.isAuthenticated()); // check passport js status
    
    if (req.isAuthenticated()) {
        return next();  // Allow Access
    }
    console.error('Auth failed - Redirecting to login');
    req.flash('error', 'Please login first.');
    res.redirect('/login'); 
}

const checkReffer = (req, res, next) => {
    const reffer = req.get('Reffer')
    if (reffer && reffer.include('/login')) {
        return next();
    }
    res.status(400).send('Access Denied.')

};

//password check middleware
const RangeXPass = (req, res, next) =>{
    const { newPass } = req.body
    let passwordRange = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{6,}$/;
    if(passwordRange.test(newPass)){
        console.error('password must have:one special charater, one capital charater, one small, one number, and be aleast 6 charater...');
        return res.status(400).send("Data is not valid");
    }
    return next();
}

const isLoggedIn = (req, res, next) => {
    if (req.session.user) {
        return next();
    } else {
        return res.redirect('/login');
    }
};


module.exports = { Authware, UserAuth, checkReffer, loginUser, RangeXPass, isLoggedIn };