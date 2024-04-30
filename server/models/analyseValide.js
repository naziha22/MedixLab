const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const analyseValideSchema = new Schema({
  nomAnalyse: { type: String },
  resultat: { type: String },
  status:{type: String , default : "pending"}
}, {
  timestamps: true,
});

analyseValideSchema.plugin(require('mongoose-autopopulate'));

const AnalyseValide = mongoose.model("Rendezvous", analyseValideSchema);
module.exports = AnalyseValide;