const mongoose = require("mongoose");
const schema = mongoose.Schema;

const typeanalyseSchema = new schema({
  nom: { type: String, required: true },
  description: { type: String, required: true },
  delaiResult: { type:Number, required: true },
  prix : {type:Number},
});

const Typeanalyse = mongoose.model("Typeanalyse", typeanalyseSchema);
module.exports = Typeanalyse;
