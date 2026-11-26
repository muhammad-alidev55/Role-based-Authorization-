const musicModel = require("../models/music.model");
const uploadFile = require("../services/storage.service");
const albumModel = require("../models/album.model");

async function createMusic(req, res) {
  const { title } = req.body;
  const result = await uploadFile(req.file.buffer);

  const music = await musicModel.create({
    title,
    Uri: result.url,
    artist: req.user.id,
  });

  res.status(201).json({ message: "Music created Succesfully.", music });
}

async function albumCreate(req, res) {
  const { title, musics } = req.body;

  const album = await albumModel.create({
    title,
    musics: musics,
    artist: req.user.id,
  });

  res.status(201).json({
    message: "Your album created successfully.",
    album,
  });
}

async function getAllMusics(req, res) {
  const musics = await musicModel.find().limit(10).populate("artist", "username email")

  res.status(200).json({
    message: "Musics fetched successfully.",
    musics,
  })
}

async function getAllAlbums(req, res) {
  const albums = await albumModel.find().select("title artist").populate("artist", "username email")
  
  res.status(200).json({
    message: "Albums fetched successfully.",
    albums,
  })
}

module.exports = {
  createMusic,
  albumCreate,
  getAllMusics, 
  getAllAlbums,
};
