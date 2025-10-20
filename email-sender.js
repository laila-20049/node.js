const nodemailer = require('nodemailer');

// إعداد البريد
let transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'messoudilaila9@gmail.com', // غير هادشي قبل رفع GitHub
        pass: '123456789Aa@' // غير هادشي قبل رفع GitHub
    }
});

let mailOptions = {
    from: 'messoudilaila9@gmail.com',
    to: 'messoudilaila9@gmail.com',
    subject: 'Test Email',
    text: 'Hello from Node.js!'
};

transporter.sendMail(mailOptions, (error, info) => {
    if (error) console.log(error);
    else console.log('Email sent: ' + info.response);
});
