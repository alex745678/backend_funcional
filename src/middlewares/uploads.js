const multer = require('multer');

//Almacenamiento en memoria
const storage = multer.memorystorage();
const upload = multer({ storage });

module.exports = upload;