const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/auth.middleware");

const upload = require("../middlewares/multer.middleware");

const musicController = require("../controllers/music.controller");

router.post(
    "/upload",
    authMiddleware.authArtist,
    upload.single("music"),
    musicController.createMusic
);

router.post(
    "/album",
    authMiddleware.authArtist,
    musicController.createAlbum
);
router.get(
    "/",
    authMiddleware.authUser,
    musicController.getAllMusics
);


router.get(
    "/albums",
    authMiddleware.authUser,
    musicController.getAllAlbums
);

router.get(
    "/albums/:albumId",
    authMiddleware.authUser,
    musicController.getAlbumById
);

module.exports = router;