const File = require("../models/File");
const fs = require("fs");

// Upload file
exports.uploadFile = async (req, res) => {
  try {
    const file = req.file;

    const newFile = await File.create({
      userId: req.user.id,
      originalName: file.originalname,
      fileName: file.filename,
      type: "uploaded",
      path: file.path,
    });

    res.json({
      message: "File uploaded successfully",
      file: newFile,
    });

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};


// Get Uploaded Files
exports.getUploadedFiles = async (req, res) => {
  try {
    const files = await File.find({
      userId: req.user.id,
      type: "uploaded",
    });

    res.json(files);

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};


// Delete File
exports.deleteFile = async (req, res) => {
  try {

    const file = await File.findById(req.params.id);

    if (!file) {
      return res.status(404).json({ message: "File not found" });
    }

    if (fs.existsSync(file.path)) {
      fs.unlinkSync(file.path);
    }

    await file.deleteOne();

    res.json({ message: "File deleted" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// Get Converted Files
exports.getConvertedFiles = async (req, res) => {
  try {
    const files = await File.find({
      userId: req.user.id,
      type: "converted",
    });

    res.json(files);

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

exports.renameFile = async (req, res) => {
  try {
    const { name } = req.body;

    const file = await File.findById(req.params.id);

    if (!file) {
      return res.status(404).json({ message: "File not found" });
    }

    file.originalName = name;

    await file.save();

    res.json({ message: "File renamed" });

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

exports.downloadFile = async (req, res) => {
  try {

    const file = await File.findById(req.params.id);

    if (!file) {
      return res.status(404).json({ message: "File not found" });
    }

    const filePath = require("path").join(
      __dirname,
      "..",
      file.path
    );

    res.download(filePath);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

exports.viewFile = async (req, res) => {
  try {

    const file = await File.findById(req.params.id);

    if (!file) {
      return res.status(404).json({ message: "File not found" });
    }

    const path = require("path");
    const filePath = path.join(__dirname, "..", file.path);

    res.sendFile(filePath);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};