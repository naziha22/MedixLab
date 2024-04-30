const express = require('express') 
const dossiermedicaleRouter = express.Router()

const Dossiermedicale=require('../models/dossiermedicale');

//add dossiermedicale
dossiermedicaleRouter.post("/add", async (req, res) => {
  try {
    let newDossiermedicale = new Dossiermedicale(req.body);
    const result = await newDossiermedicale.save();
    res.send({ dossiermedicale: result, msg: "dossiermedicale added" });
  } catch (error) {
    console.log(error);
  }
});
//get all dossiermedicales
dossiermedicaleRouter.get("/all", async (req, res) => {
  try {
    let result = await Dossiermedicale.find();
    res.send({
      dossiermedicales: result,
      msg: "all dossiermedicales",
    });
  } catch (error) {
    console.log(error);
  }
});


///get  dossiermedicales by id
dossiermedicaleRouter.get("/get/:id", async (req, res) => {
  try {
    let result = await Dossiermedicale.findById(req.params.id);
    res.send({
      dossiermedicales: result,
      msg: "this is the dossiermedicale by id",
    });
  } catch (error) {
    console.log(error);
  }
});



//update dossiermedicale by id

dossiermedicaleRouter.put("/update/:id", async (req, res) => {
  try {
    let result = await Dossiermedicale.findByIdAndUpdate(
      { _id: req.params.id },
      { $set: { ...req.body } },
      { new: true }
    );
    res.send({ newDossiermedicale: result, msg: "Dossiermedicale updated" });
  } catch (error) {
    console.log(error);
  }
});
//delete dossiermedicale
dossiermedicaleRouter.delete("/delete/:id", async (req, res) => {
  try {
    let result = await Dossiermedicale.findByIdAndDelete(req.params.id);
    res.send({ msg: "dossiermedicale is delete" });
  } catch (error) {
    console.log(error);
  }
});

// delet all dossiermedicales
dossiermedicaleRouter.delete("/deleteAll", async (req, res) => {
    try {
      let result = await Dossiermedicale.deleteMany({
        confirmed: req.body.confirmed,
      });
      res.send({ msg: "all dossiermedicales deleted" });
    } catch (error) {
      console.log(error);
    }
  });

module.exports=dossiermedicaleRouter