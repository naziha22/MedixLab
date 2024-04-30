function verifierAutorisationLaboratoire(req, res, next) {
    if (req.user && req.user.typeUtilisateur === 'laboratoire') {
        next(); // L'utilisateur est un laboratoire, continuer
    } else {
        res.status(403).json({ message: 'Accès refusé' });
    }
}

// Middleware de vérification d'autorisation pour les routes de création de comptes patients et médecins
router.post('/patients', verifierAutorisationLaboratoire, async (req, res) => {
    // Créer un nouveau compte patient
});

router.post('/medecins', verifierAutorisationLaboratoire, async (req, res) => {
    // Créer un nouveau compte médecin
});