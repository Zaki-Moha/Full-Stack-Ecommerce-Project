const express =require('express')
const _ =express.Router()

_.post('/registration', (req, res) => {
  console.log("I am registration");
});

module.exports=_