const express = require('express') 
const laboratoireRouter = express.Router()

const Laboratoire=require('../models/user');


laboratoireRouter.post("/add", async (req, res) => {
  try {
    let newLaboratoire = new Laboratoire(req.body);
    const result = await newLaboratoire.save();
    res.send({ laboratoire: result, msg: "laboratoire added" });
  } catch (error) {
    console.log(error);
  }
});

laboratoireRouter.get("/all", async (req, res) => {
  try {
    let result = await Laboratoire.find();
    res.send({
      laboratoire: result,
      msg: "all laboratoires",
    });
  } catch (error) {
    console.log(error);
  }
});


///get  analyses by id
laboratoireRouter.get("/get/:id", async (req, res) => {
  try {
    let result = await Laboratoire.findById(req.params.id);
    res.send({
      laboratoires: result,
      msg: "this is the laboratoire by id",
    });
  } catch (error) {
    console.log(error);
  }
});



//update analyse by id

laboratoireRouter.put("/update/:id", async (req, res) => {
  try {
    let result = await Laboratoire.findByIdAndUpdate(
      { _id: req.params.id },
      { $set: { ...req.body } },
      { new: true }
    );
    res.send({ newLaboratoire: result, msg: "Laboratoire updated" });
  } catch (error) {
    console.log(error);
  }
});
//delete analyse
laboratoireRouter.delete("/delete/:id", async (req, res) => {
  try {
    let result = await Laboratoire.findByIdAndDelete(req.params.id);
    res.send({ msg: "laboratoire is delete" });
  } catch (error) {
    console.log(error);
  }
});

// delet all analyses
laboratoireRouter.delete("/deleteAll", async (req, res) => {
    try {
      let result = await Laboratoire.deleteMany({
        confirmed: req.body.confirmed,
      });
      res.send({ msg: "all laboratoires deleted" });
    } catch (error) {
      console.log(error);
    }
  });

module.exports=laboratoireRouter