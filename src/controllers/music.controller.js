const musicModel = require("../models/music.model");
const albumModel = require("../models/album.model");
const { uploadFile } = require("../services/storage.service");

async function createMusic(req, res) {

    const decoded = req.user;

    const { title } = req.body;
    const file = req.file;

    const result = await uploadFile(file.buffer.toString("base64"));

    const music = await musicModel.create({
        uri: result.url,
        title,
        artist: decoded.id,
    });

    res.status(201).json({
        message: "Music created successfully",
        music: {
            id: music._id,
            uri: music.uri,
            title: music.title,
            artist: music.artist,
        }
    });

}

async function createAlbum(req, res) {

    const decoded = req.user;

    const { title, musicIds } = req.body;

    const album = await albumModel.create({
        title,
        artist: decoded.id,
        musics: musicIds,
    });

    res.status(201).json({
        message: "Album created successfully",
        album: {
            id: album._id,
            title: album.title,
            artist: album.artist,
            music: album.musics,
        }
    });

}

async function getAllMusics(req, res) {

    const musics = await musicModel
    .find()
    .limit(2)
    .populate("artist",("username,email"));

    res.status(200).json({
        message: "Musics fetched successfully",
        musics: musics,
    });

}

async function getAllAlbums(req, res) {

    const albums = await albumModel
        .find()
        .populate("artist", "username email")
        .populate("musics");

    res.status(200).json({
        message: "Albums fetched successfully",
        albums: albums,
    });

}

async function getAlbumById(req, res) {

    const albumId = req.params.albumId;

    const album = await albumModel
        .findById(albumId)
        .populate("artist", "username email")
        .populate("musics");

    return res.status(200).json({
        message: "Album fetched successfully",
        album: album,
    });

}

module.exports = {
    createMusic,
    createAlbum,
    getAllMusics,
    getAllAlbums,
    getAlbumById,
};