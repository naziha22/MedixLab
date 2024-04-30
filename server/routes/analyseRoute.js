const express = require('express') 
const analyseRouter = express.Router()

const Analyse=require('../models/analyse');


//add analyse
analyseRouter.post("/add", async (req, res) => {
  try {
    let newAnalyse = new Analyse(req.body);
    const result = await newAnalyse.save();
    res.send({ analyse: result, msg: "analyse added" });
  } catch (error) {
    console.log(error);
  }
});
//get all analyses
analyseRouter.get('/', async (req, res) => {
  try {
    const analyses = await Analyse.find();
    res.json(analyses);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Erreur serveur');
  }
});


///get  analyses by id
analyseRouter.get("/get/:id", async (req, res) => {
  try {
    let result = await Analyse.findById(req.params.id);
    res.send({
      analyses: result,
      msg: "this is the analyse by id",
    });
  } catch (error) {
    console.log(error);
  }
});



//update analyse by id

analyseRouter.put("/update/:id", async (req, res) => {
  try {
    let result = await Analyse.findByIdAndUpdate(
      { _id: req.params.id },
      { $set: { ...req.body } },
      { new: true }
    );
    res.send({ newAnalyse: result, msg: "Analyse updated" });
  } catch (error) {
    console.log(error);
  }
});
//delete analyse
analyseRouter.delete("/delete/:id", async (req, res) => {
  try {
    let result = await Analyse.findByIdAndDelete(req.params.id);
    res.send({ msg: "analyse is delete" });
  } catch (error) {
    console.log(error);
  }
});

// delet all analyses
analyseRouter.delete("/deleteAll", async (req, res) => {
    try {
      let result = await Analyse.deleteMany({
        confirmed: req.body.confirmed,
      });
      res.send({ msg: "all analyses deleted" });
    } catch (error) {
      console.log(error);
    }
  });

module.exports=analyseRouter