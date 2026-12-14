var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function (req, res, next) {
  var places = [
    { name: 'Home', rating: 10 },
    { name: 'Dad\'s house', rating: 10 },
    { name: 'New York City', rating: 6 },
    { name: 'Ocean City MD', rating: 7 },
    { name: 'Virginia Beach', rating: 5 }
  ];
  // create a name
  var myname = "Ethan Weis";
  res.render('index', {
    title: 'Favorite Places',
    places: places,
    myname: myname
  });
});
module.exports = router;