const express = require("express")
const multer = require("multer")
const musicController = require("../controllers/music.controller.")
const authMiddleware = require("../middlewares/auth.middleware")
const router = express.Router()

const upload = multer({storage: multer.memoryStorage()})

router.post("/create", authMiddleware.authArtist, upload.single("music"), musicController.createMusic)

router.post("/album", authMiddleware.authArtist, musicController.albumCreate)

router.get("/", authMiddleware.authUser ,musicController.getAllMusics)

router.get("/albums", authMiddleware.authUser, musicController.getAllAlbums )

module.exports = router