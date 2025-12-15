const express = require('express')

const { getStudent , postStudent,update,remove } = require('./userControl.js')

const router = express.Router()

router.get( '/' , getStudent)
router.post( '/' , postStudent)
router.patch('/:id' , update )
router.delete('/:id' , remove )

module.exports = router