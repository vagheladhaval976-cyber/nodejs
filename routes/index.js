var express = require('express');
var router = express.Router();
var user = require('../controller/usercontroller');

/* GET home page. */
router.post('/',user.insertData);    
router.get('/',user.GetData);
router.post('/login', user.login);
router.get('/logout', user.logout);



module.exports = router;
