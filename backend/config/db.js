const mongoose = require("mongoose");
mongoose.connect("mongodb://127.0.0.1:27017/compliance_system");
module.exports = mongoose;
