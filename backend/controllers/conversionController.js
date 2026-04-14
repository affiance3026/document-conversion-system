const sharp = require("sharp");
const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");
const { exec } = require("child_process");
const File = require("../models/File");


// Convert File
exports.convertFile = async (req, res) => {
  try {
    const { format, fileId } = req.body;

    const file = await File.findById(fileId);

    if (!file) {
      return res.status(404).json({ message: "File not found" });
    }

    const inputPath = file.path;
    const outputName = Date.now() + "-converted";
    let outputPath = `converted/${outputName}.${format}`;

    // IMAGE → PNG
    if (format === "png") {
      await sharp(inputPath).png().toFile(outputPath);
    }

    // IMAGE → JPG
    if (format === "jpg") {
      await sharp(inputPath).jpeg().toFile(outputPath);
    }

    // IMAGE → PDF
    if (format === "pdf") {
      const doc = new PDFDocument();
      const stream = fs.createWriteStream(outputPath);

      doc.pipe(stream);

      doc.image(inputPath, {
        fit: [500, 700],
        align: "center",
        valign: "center",
      });

      doc.end();

      await new Promise(resolve => stream.on("finish", resolve));
    }

    // PDF → DOCX
    if (format === "docx-from-pdf") {

      const outputFile = `converted/${outputName}.docx`;

      const cmd = `python python/pdf_to_docx.py "${inputPath}" "${outputFile}"`;

      exec(cmd);

      outputPath = outputFile;
    }

    // DOCX → PDF
    if (format === "pdf-from-docx") {

      const outputFile = `converted/${outputName}.pdf`;

      const cmd = `python python/docx_to_pdf.py "${inputPath}" "${outputFile}"`;

      exec(cmd);

      outputPath = outputFile;
    }

    // TXT → PDF
    if (format === "pdf-from-txt") {

      const outputFile = `converted/${outputName}.pdf`;

      const cmd = `python python/txt_to_pdf.py "${inputPath}" "${outputFile}"`;

      exec(cmd);

      outputPath = outputFile;
    }

    // Get original file name without extension
    const baseName = path.parse(file.originalName).name;

    // Get extension from output
    const ext = path.extname(outputPath);

    // Final converted filename
    const convertedName = `${baseName}${ext}`;

    const newFile = await File.create({
      userId: req.user.id,
      originalName: convertedName,
      fileName: path.basename(outputPath),
      type: "converted",
      path: outputPath,
    });

    res.json({
      message: "File converted successfully",
      file: newFile,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Conversion failed" });
  }
};