// var express = require('express');
// var router = express.Router();

// /* GET users listing. */
// router.get('/', function(req, res, next) {
//   res.send('respond with a resource');
// });

// module.exports = router;

var express = require('express');
var router = express.Router();
var user = require('../controller/usercontroller');
var auth = require('../middleware/auth');

// insert data
router.post('/', user.insertData);

// get data (protected route)
router.get('/', auth.auth, user.GetData);

// login
router.post('/login', user.login);

// logout
router.get('/logout', user.logout);

module.exports = router;
