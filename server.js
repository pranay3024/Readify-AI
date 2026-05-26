const express = require("express");
const multer = require("multer");
const cors = require("cors");

const Tesseract = require("tesseract.js");

const Sentiment = require("sentiment");

const translate = require("translate-google");

const app = express();

app.use(cors());

app.use(express.static("public"));

const upload = multer({
  dest: "uploads/",
});

const sentiment = new Sentiment();

app.post(
  "/analyze",
  upload.single("image"),

  async (req, res) => {

    try {

      // OCR TEXT EXTRACTION
      const result =
        await Tesseract.recognize(
          req.file.path,
          "eng"
        );

      const extractedText =
        result.data.text;

      // NUMBER EXTRACTION
      const numbers =
        extractedText.match(/\d+/g);

      // SENTIMENT ANALYSIS
      const sentimentResult =
        sentiment.analyze(
          extractedText
        );

      // TRANSLATION
      const translatedText =
        await translate(
          extractedText,
          {
            to: "hi",
          }
        );

      // RESPONSE
      res.json({

        extractedText,

        numbers,

        sentimentScore:
          sentimentResult.score,

        translatedText,

      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        error:
          "Something went wrong",
      });

    }

  }
);

app.listen(3000, () => {

  console.log(
    "Server running on port 3000"
  );

});