const mongoose = require("mongoose");
const schema = mongoose.Schema;

const resultatSchema = new schema({
  idResultat: { type: String, required: true },
  idAnalyse: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    autopopulate: true

  },
  dateResultat: { type: Date, required: true },
  interpretation: { type: String },
  ordonnance: { type: String },
}, {
  timestamps: true,
});
resultatSchema.plugin(require('mongoose-autopopulate'));

const Resultat = mongoose.model("Resultat", resultatSchema);
module.exports = Resultat;
