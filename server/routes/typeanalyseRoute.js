const express = require('express') 
const typeanalyseRouter = express.Router()

const Typeanalyse=require('../models/typeanalyse');

//add typeanalyse
typeanalyseRouter.post("/add", async (req, res) => {
  try {
    let newTypeanalyse = new Typeanalyse(req.body);
    const result = await newTypeanalyse.save();
    res.send({ typeanalyse: result, msg: "typeanalyse added" });
  } catch (error) {
    console.log(error);
  }
});
//get all typeanalyses
typeanalyseRouter.get("/all", async (req, res) => {
  try {
    let result = await Typeanalyse.find();
    res.send({
      typeanalyses: result,
      msg: "all typeanalyses",
    });
  } catch (error) {
    console.log(error);
  }
});


///get  typeanalyses by id
typeanalyseRouter.get("/get/:id", async (req, res) => {
  try {
    let result = await Typeanalyse.findById(req.params.id);
    res.send({
      typeanalyses: result,
      msg: "this is the typeanalyse by id",
    });
  } catch (error) {
    console.log(error);
  }
});



//update typeanalyse by id

typeanalyseRouter.put("/update/:id", async (req, res) => {
  try {
    let result = await Typeanalyse.findByIdAndUpdate(
      { _id: req.params.id },
      { $set: { ...req.body } },
      { new: true }
    );
    res.send({ newTypeanalyse: result, msg: "Typeanalyse updated" });
  } catch (error) {
    console.log(error);
  }
});
//delete typeanalyse
typeanalyseRouter.delete("/delete/:id", async (req, res) => {
  try {
    let result = await Typeanalyse.findByIdAndDelete(req.params.id);
    res.send({ msg: "typeanalyse is delete" });
  } catch (error) {
    console.log(error);
  }
});

// delet all typeanalyses
typeanalyseRouter.delete("/deleteAll", async (req, res) => {
    try {
      let result = await Typeanalyse.deleteMany({
        confirmed: req.body.confirmed,
      });
      res.send({ msg: "all typeanalyses deleted" });
    } catch (error) {
      console.log(error);
    }
  });

module.exports=typeanalyseRouter