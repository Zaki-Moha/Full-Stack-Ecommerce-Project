const express = require('express')
const router = express.Router()
const Auth = require('./api/registration')

_.use('/api/vq',Auth)

module.exports=_