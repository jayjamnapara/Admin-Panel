const { mailer } = require("../helper/mailer");
const Auth = require("../model/userSchema")

const home = async (req, res) => {
    try {
        let UserData = await Auth.find({});
        res.render('Home', { data: UserData });
    }
    catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
}

const getSignup = (req, res) => {
    try {
        res.render('Signup');
    }
    catch (err) {
        console.error(err)
        res.status(500).send("server error")
    }
}

//handle signup
const SignUp = async (req, res) => {
    try {
        let data = await Auth.create(req.body);
        res.cookie('logged', data.id).redirect('/login');
    } catch (err) {
        console.log(err)
        res.status(500).send('error creating user.')
    }
}

const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const data = await Auth.findOne({ email: email });

        if (!data) {
            req.flash('error', 'Email is is not valid......');
            return res.redirect('/login');
        }

        if (data.password !== password) {
            req.flash('error', 'Password is incorrect.......');
            return res.redirect('/login');
        }

        //set session for current user 
        req.session.user = {
            name: data.name,
            email: data.email,
            phone: data.phone
        }

        // set simple cookie if needed 
        res.cookie('logged', true, { httpOnly: true });
        return res.redirect('/');
    } catch (err) {
        console.error('Login Error:', err);
        return res.status(500).render('login', { error: 'Server Error. Please try again later.' });
    }
}

const getlogin = (req, res) => {
    return res.render("login");
}

const local = (req, res) => {
    console.log(req.body);
    return res.send('logged in successfully.......');
}

// using passport
const logout = (req, res) => {
    req.logout((err) => {
        if (err) {
            return next(err)
        }
        //set redirect URL (could be dynamic based on condition).
        const redirectURL = '/login?logout=success'
        res.redirect(redirectURL)
    })
}

// forgot password OTP verification
var OTP;
var userID;
let forgotPass = async (req, res) => {
    OTP = Math.floor(100000 + Math.random() * 900000); // Ensures 6-digit OTP
    const { email } = req.body;

    try {
        // Wait for the user to be fetched
        const userMail = await Auth.findOne({ email: email });

        if (!userMail) {
            return res.status(404).send("The email you provided is not registered.");
        }

        //user Id get it
        userID = userMail._id
        console.log(userID)

        // Configure the mailer
        const mail = mailer();
        const mailoption = {
            from: 'jaygajjar2705@gmail.com',
            to: email,
            subject: "Forgot Password OTP Verification",
            text: OTP.toString()
        };

        // Send the mail and respond only once
        mail.sendMail(mailoption, (err, info) => {
            if (err) {
                console.error("Mail error:", err);
                return res.status(500).send("Failed to send OTP email.");
            } else {
                console.log("Mail sent:", info);
                // You can store OTP in session or DB here if needed
                return res.redirect('/verify');
            }
        });

    } catch (error) {
        console.error("Server error:", error);
        return res.status(500).send("Internal server error.");
    }
};

const verify = (req, res) => {
    res.render('verify');
}

const verifyOTP = (req, res) => {
    let token = req.body.OTP;
    if (token == OTP) {
        res.redirect(`/changepass/${userID}`)
    }
    else {
        res.send('Wrong OTP');
    }
}

//forgot password 
const forgot = (req, res) => {
    res.render('forgotPass');
}

//change password page
const changePass = async (req, res) => {
    const { id } = req.params;

    try {
        const user = await Auth.findById(id);
        if (!user) {
            return res.status(404).send('User not found');
        }

        res.render('changePass', {id:id, error:'id is not find'}); // Pass user ID to view
    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
}

const change = async (req, res) =>{
    const { id } = req.params;
    const { newpass, confrimpass } = req.body

    if(newpass !== confrimpass){
        req.flash('error', 'Password or confirm Password do not match');
        return res.redirect(`/changepass/${id}`)
    }

    try{
        const user = await Auth.findByIdAndUpdate(id, { password: newpass });
        if(!user){
            return res.status(400).send('User not found it.')
        }
        return res.redirect('/login')
    }
    catch(err){
        console.error(err)
    }
}

//without passport.js
const LogOut = (req, res) => {
    req.session.destroy((err) => {
        const redirectURL = err ? 'login?error=logout' : '/login?logout=success';
        res.send(redirectURL)
    })
}

module.exports = {
    home,
    SignUp,
    getSignup,
    login,
    local,
    getlogin,
    logout,
    LogOut,
    forgotPass,
    forgot,
    verify,
    verifyOTP,
    changePass,
    change,
}