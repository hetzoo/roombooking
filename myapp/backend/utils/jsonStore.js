const fs = require("fs");
const path = require("path");

const DATA_FOLDER = path.join(__dirname, "..", "data");

function readData(fileName) {
  const filePath = path.join(DATA_FOLDER, fileName);
  const text = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(text);
}

function writeData(fileName, data) {
  const filePath = path.join(DATA_FOLDER, fileName);
  const text = JSON.stringify(data, null, 2);
  fs.writeFileSync(filePath, text, "utf-8");
}

module.exports = {
  readData: readData,
  writeData: writeData,
};
