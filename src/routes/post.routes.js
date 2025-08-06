const express = require("express")
const multer = require("multer")
const authmiddleware = require("../middlewares/authmiddleware")
const {createPost} = require("../controllers/post.controller")

const router = express.Router()
const upload = multer({storage: multer.memoryStorage()})

router.post("/",authmiddleware,
    upload.single("image"),createPost)

module.exports = router