const express = require('express') 
const resultatRouter = express.Router()

const Resultat=require('../models/resultat');

//add resultat
resultatRouter.post("/add", async (req, res) => {
  try {
    let newResultat = new Resultat(req.body);
    const result = await newResultat.save();
    res.send({ resultat: result, msg: "resultat added" });
  } catch (error) {
    console.log(error);
  }
});
//get all resultats
resultatRouter.get("/all", async (req, res) => {
  try {
    let result = await Resultat.find();
    res.send({
      resultats: result,
      msg: "all resultats",
    });
  } catch (error) {
    console.log(error);
  }
});


///get  resultats by id
resultatRouter.get("/get/:id", async (req, res) => {
  try {
    let result = await Resultat.findById(req.params.id);
    res.send({
      resultats: result,
      msg: "this is the resultat by id",
    });
  } catch (error) {
    console.log(error);
  }
});



//update resultat by id

resultatRouter.put("/update/:id", async (req, res) => {
  try {
    let result = await Resultat.findByIdAndUpdate(
      { _id: req.params.id },
      { $set: { ...req.body } },
      { new: true }
    );
    res.send({ newResultat: result, msg: "Resultat updated" });
  } catch (error) {
    console.log(error);
  }
});
//delete resultat
resultatRouter.delete("/delete/:id", async (req, res) => {
  try {
    let result = await Resultat.findByIdAndDelete(req.params.id);
    res.send({ msg: "resultat is delete" });
  } catch (error) {
    console.log(error);
  }
});

// delet all resultats
resultatRouter.delete("/deleteAll", async (req, res) => {
    try {
      let result = await Resultat.deleteMany({
        confirmed: req.body.confirmed,
      });
      res.send({ msg: "all resultats deleted" });
    } catch (error) {
      console.log(error);
    }
  });

module.exports=resultatRouter