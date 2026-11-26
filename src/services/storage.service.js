const ImageKit = require("@imagekit/nodejs")

const imagekitClient = new ImageKit({
    privateKey: process.env.IMAGEKIT_KEY,
})

async function uploadFile(buffer) {
    const result = await imagekitClient.files.upload({
        file: buffer.toString("base64"),
        fileName: "Audio.mp3",
    })

    return result
}

module.exports = uploadFile;    