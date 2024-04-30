const express = require('express') 
const rendezvousRouter = express.Router()
const fs = require('fs');
const path = require('path');


const Rendezvous=require('../models/rendezvous');

//add rendezvous
rendezvousRouter.post("/add", (req, res) => {
  const {nomAnalyse, date, heure, status } = req.body;
  const newRendezvous = new Rendezvous({  
    nomAnalyse,
      date,
      heure,
      status
  });
  newRendezvous.save()
      .then(() => res.json("RDV added!"))
      .catch(err => res.status(400).json("Error: " + err));
});

//get all rendezvouss
rendezvousRouter.get("/all", async (req, res) => {
  try {
    let result = await Rendezvous.find();
    res.send({
      rendezvouss: result,
      msg: "all rendezvouss",
    });
  } catch (error) {
    console.log(error);
  }
});
rendezvousRouter.get("/pending", (req, res) => {
  Rendezvous.find({ status: "pending" })
    .then(rendezvous => res.json(rendezvous))
    .catch(err => res.status(400).json("Error: " + err));
});
rendezvousRouter.get("/approved", (req, res) => {
  Rendezvous.find({ status: "approved" })
    .then(rendezvous => res.json(rendezvous))
    .catch(err => res.status(400).json("Error: " + err));
});
rendezvousRouter.get("/rejected", (req, res) => {
  Rendezvous.find({ status: "rejected" })
    .then(rendezvous => res.json(rendezvous))
    .catch(err => res.status(400).json("Error: " + err));
});

///get  rendezvouss by id
rendezvousRouter.get("/get/:id", async (req, res) => {
  try {
    let result = await Rendezvous.findById(req.params.id);
    res.send({
      rendezvouss: result,
      msg: "this is the rendezvous by id",
    });
  } catch (error) {
    console.log(error);
  }
});

rendezvousRouter.put('/rendezvous/:id/resultat', async (req, res) => {
  const rendezVousId = req.params.id;
  const { resultat } = req.body;

  try {
      const rendezVous = await RendezVous.findByIdAndUpdate(rendezVousId, { resultat }, { new: true });
      res.json(rendezVous);
  } catch (error) {
      res.status(500).json({ message: 'Failed to update result for rendezvous' });
  }
});

rendezvousRouter.put('/rendezvous/update/:id', async (req, res) => {
  try {
      const rendezVousId = req.params.id;
      const { status, resultat } = req.body;

      let updateFields = { status };
      if (status === 'valide' && resultat) {
          // Mettre à jour le rendez-vous avec le chemin du fichier PDF
          updateFields = { ...updateFields, resultat };
      }

      await RendezVous.findByIdAndUpdate(rendezVousId, updateFields);
      res.status(200).send("Rendez-vous mis à jour avec succès");
  } catch (error) {
      console.error(error);
      res.status(500).send("Erreur lors de la mise à jour du rendez-vous");
  }
});


//update rendezvous by id

rendezvousRouter.put("/update/:id", async (req, res) => {
  try {
    let result = await Rendezvous.findByIdAndUpdate(
      { _id: req.params.id },
      { $set: { ...req.body } },
      { new: true }
    );
    res.send({ newRendezvous: result, msg: "Rendezvous updated" });
  } catch (error) {
    console.log(error);
  }
});
rendezvousRouter.get('/rendezvous/resultat/:id', async (req, res) => {
  try {
      const rendezVous = await RendezVous.findById(req.params.id);
      if (!rendezVous || rendezVous.status !== 'valide' || !rendezVous.resultat) {
          return res.status(404).send({ message: 'Résultat non trouvé' });
      }

      // Renvoyer le fichier PDF
      res.set('Content-Type', 'application/pdf');
      res.send(rendezVous.resultat);
  } catch (error) {
      res.status(500).send({ message: 'Erreur lors du téléchargement du fichier PDF' });
  }
});

rendezvousRouter.get('/rendezvous/resultat/:id', (req, res) => {
  const rendezVousId = req.params.id;
  // Ici, vous devriez remplacer cette partie par la logique appropriée pour récupérer le résultat du rendez-vous depuis la base de données ou un système de fichiers
  const resultatFilePath = `chemin/vers/votre/fichier/resultat_${rendezVousId}.pdf`;
  
  // Vérifiez si le fichier existe
  if (fs.existsSync(resultatFilePath)) {
      // Renvoie le fichier en tant que téléchargement
      res.download(resultatFilePath, `resultat_${rendezVousId}.pdf`, (err) => {
          if (err) {
              // Gérez les erreurs ici
              res.status(500).send("Une erreur s'est produite lors du téléchargement du fichier.");
          }
      });
  } else {
      res.status(404).send("Le fichier n'a pas été trouvé.");
  }
});



//delete rendezvous
rendezvousRouter.delete("/delete/:id", async (req, res) => {
  try {
    let result = await Rendezvous.findByIdAndDelete(req.params.id);
    res.send({ msg: "rendezvous is delete" });
  } catch (error) {
    console.log(error);
  }
});

// delet all rendezvouss
rendezvousRouter.delete("/deleteAll", async (req, res) => {
    try {
      let result = await Rendezvous.deleteMany({
        confirmed: req.body.confirmed,
      });
      res.send({ msg: "all rendezvouss deleted" });
    } catch (error) {
      console.log(error);
    }
  });

module.exports=rendezvousRouter