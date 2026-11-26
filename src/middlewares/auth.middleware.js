const jwt = require("jsonwebtoken");

async function authArtist(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res
      .status(401)
      .json({ message: "You don't have to access to create music." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "artist") {
      res
        .status(401)
        .json({ message: "You don't have to access to create music." });
    }

    req.user = decoded;

    next();
  } catch (err) {
    console.log("\n\nGenerated Error:", err);
    res.status(401).json({
      message: "Unautorized Access.",
    });
  }
}

async function authUser(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res
      .status(401)
      .json({ message: "Unauthorized Access." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "artist" && decoded.role !== "user" ) {
      res
        .status(401)
        .json({ message: "You don't have to access to create music." });
    }

    req.user = decoded;

    next();
  } catch (err) {
    console.log("\n\nGenerated Error:", err);
    res.status(401).json({
      message: "Unautorized Access.",
    });
  }
}

module.exports = {
  authArtist,
  authUser,
};
