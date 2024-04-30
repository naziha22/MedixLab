const mongoose = require("mongoose");
const schema = mongoose.Schema;

const dossiermedicaleSchema = new schema({
  idM: { type: String, required: true },
  idPatient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", required: true,
    autopopulate: true

  },

});
dossiermedicaleSchema.plugin(require('mongoose-autopopulate'));

const Dossiermedicale = mongoose.model("Dossiermedicale", dossiermedicaleSchema);
module.exports = Dossiermedicale;
