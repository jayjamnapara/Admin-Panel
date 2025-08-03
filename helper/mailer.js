const mail = require('nodemailer')

const mailer = () =>{
    let transport = mail.createTransport({
        service: "gmail",
        auth:{
            user:"jaygajjar2705@gmail.com",
            pass:"kdkzdgwbuuvvacxi"
        }
    })
    return transport;
} 

module.exports = { mailer }