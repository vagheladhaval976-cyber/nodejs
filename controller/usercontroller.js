const user = require('../model/usermodel');
var jwt = require('jsonwebtoken');
let nodemailer = require('nodemailer');
const bcrypt = require('bcrypt');
var { LocalStorage } = require('node-localstorage');
var Storage = new LocalStorage('./scratch');

// mail auth
let transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'vagheladhaval976@gmail.com',
        pass: 'sgce pmos nlax pabg'
    }
});
    
// insert data 
exports.insertData = async (req, res) => {
    try {

        var b_pass = await bcrypt.hash(req.body.password, 10);
        req.body.password = b_pass;

        var data = await user.create(req.body);
        res.status(200).json({
            status: 'success',
            data: data
        })

        let mailOptions = {
            from: 'vagheladhaval976@gmail.com', 
            to: req.body.email,
            subject: 'Sending Email using Node.js',
            // text: 'Your Registration success vaghela' 
            html:'<h1>Hy Vaghela</h1><p>Your Registration success</p>'

        };

        transporter.sendMail(mailOptions, function (error, info)     {
            if (error) {
                console.log(error);
            } else {
                console.log('Email sent: ' + info.response);    
            }      
        });

    } catch (error) {
        res.status(400).json({
            status: 'fail',
            message: error.errmsg
        })
    }
}

// get data
exports.GetData = async (req, res) => {
    try {


        var limit = 2;
        var page = req.query.page || 1;
        var PageNo = parseInt(page);

        var skip = (page - 1) * limit;

        var TotalData = await user.countDocuments();
        var TotalPage = Math.ceil(TotalData / limit);

        var data = await user.find().limit(limit).skip(skip);

        res.status(200).json({
            status: 'success',
            data: data,
            TotalPage,
            PageNo
        });

    } catch (error) {
        res.status(400).json({
            status: 'fail',
            message: error.message || error.errmsg
        });
    }
};

// login
exports.login = async (req, res) => {

    var email = req.body.email;
    var password = req.body.password;

    var data = await user.find({ email: email });
    var UserId = await Storage.getItem('UserId');

    if (UserId == undefined) {

        if (data.length == 1) {

            bcrypt.compare(req.body.password, data[0].password, async function (err, result) {

                if (result == true) {

                    await Storage.setItem('UserId', data[0].id);

                    var token = await jwt.sign({ id: data[0].id }, 'cdmi');

                    res.status(200).json({
                        status: 'login success',
                        token: token
                    });

                } else {

                    res.status(401).json({
                        status: 'failure',
                        message: 'check your email and password'
                    })

                }

            });

        } else {

            res.status(401).json({
                status: 'failure',
                message: 'check your email and password'
            })

        }

    } else {

        res.status(200).json({
            status: 'already login'
        });

    }

}

// logout
exports.logout = async (req, res) => {

    await Storage.clear();

    res.status(200).json({
        status: 'logout success'
    });

}