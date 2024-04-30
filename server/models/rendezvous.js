const mongoose = require("mongoose");
const schema = mongoose.Schema;

const rendezvousSchema = new schema({
  
  nomAnalyse: { type: String },
  date: { type: String },
  heure: { type: String },
  status:{type: String , default : "pending"},
  resultat: { type: String },
}, {
  timestamps: true,
});
rendezvousSchema.plugin(require('mongoose-autopopulate'));

const Rendezvous = mongoose.model("Rendezvous", rendezvousSchema);
module.exports = Rendezvous;