const mongoose = require("mongoose");
const schema = mongoose.Schema;

const userSchema = new schema({
  // username: { type: String, required: true },
  nom: { type: String, required: true },
  prenom: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['laboratoire', 'medecin', 'patient', 'administrateur'], required: true  },
  laboratoire: { type: schema.Types.ObjectId, ref: 'Laboratoire' },
  num_tel:{ type: String},
  adresse:{ type: String},
  date_naissaince:{ type: String},
  // user_img: { type: String },
  resetPasswordToken: { type: String },
  resetPasswordExpires: { type: Date },
  isActivated: { type: Boolean, default: false },
  activationToken: { type: String },
});

const User = mongoose.model("User", userSchema);
module.exports = User;
