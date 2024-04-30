const express = require('express');
const router = express.Router();
const AnalyseValide = require('./models/AnalyseValide');

// Route pour approuver une demande de rendez-vous
router.put('/rendezvous/approuver/:id', async (req, res) => {
    const { id } = req.params;
    try {
        // Mettre à jour le statut de la demande de rendez-vous en "approuvé"
        await Demande.findByIdAndUpdate(id, { statut: 'approuvé' });

        // Créer une nouvelle instance d'AnalyseValide
        const nouvelleAnalyseValide = new AnalyseValide({
            nomAnalyse: req.body.nomAnalyse,
            statut: 'valide',
            resultat: req.body.resultat
        });

        // Enregistrer l'analyse valide dans la base de données
        await nouvelleAnalyseValide.save();

        res.status(200).json({ message: 'Demande de rendez-vous approuvée et analyse valide enregistrée avec succès' });
    } catch (error) {
        res.status(500).json({ error: 'Erreur lors de l\'approbation de la demande de rendez-vous' });
    }
});

module.exports = router;