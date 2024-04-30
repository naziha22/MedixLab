const mongoose = require("mongoose");
const schema = mongoose.Schema;

const analyseSchema = new schema({
  
  nomAnalyse: { type: String, required: true },
  typeAnalyse: { type: String, required: true },
  description: { type: String, required: true },
  prix: { type: Number, required: true },
  
});

const Analyse = mongoose.model("Analyse", analyseSchema);

module.exports = Analyse;
