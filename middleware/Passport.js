const passport = require("passport");
const Auth = require("../model/userSchema");
const LocalStrategy = require('passport-local').Strategy;

const passportAuth = (passport) => {
    passport.use(new LocalStrategy({
        usernameField:'email', 
        passwordField:'password'
    },async (email, password, done) => {
        try {
            let User = await Auth.findOne({ email: email });
            if (!User) {
                return done(null, false, {message:"Invalid E-mail ID"});
            }
            if (User.password !== password) {
                return done(null, false, {message:"Invalid Password"});
            }
            return done(null, User);
        }
        catch (err) {
            return done(err);
        }
    }));

    // seralize User
    passport.serializeUser((User, done) => {
        return done(null, User.id);
    })

    // de-seralize User
    passport.deserializeUser(async (id, done) => {
        try {
            let User = await Auth.findById(id);
            return done(null, User);
        }
        catch(err){
            return done(err)
        }
    })
}

module.exports = { passportAuth }


// const passport = require("passport");
// const Auth = require("../model/userSchema");
// const LocalStrategy = require('passport-local').Strategy;

// const passportAuth = (passport) => {
//     // Local Strategy expects usernameField & passwordField
//     passport.use(new LocalStrategy({
//         usernameField: 'email',     // mapping `email` as the username
//         passwordField: 'password'   // default, but specifying for clarity
//     }, async (email, password, done) => {
//         try {
//             const user = await Auth.findOne({ email: email });

//             if (!user) {
//                 return done(null, false, { message: 'User not found' });
//             }

//             // Plain text comparison since you don't want bcrypt now
//             if (user.password !== password) {
//                 return done(null, false, { message: 'Invalid password' });
//             }

//             return done(null, user);
//         } catch (err) {
//             return done(err);
//         }
//     }));

//     passport.serializeUser((user, done) => {
//         done(null, user.id);
//     });

//     passport.deserializeUser(async (id, done) => {
//         try {
//             const user = await Auth.findById(id);
//             done(null, user);
//         } catch (err) {
//             done(err);
//         }
//     });
// };

// module.exports = { passportAuth };