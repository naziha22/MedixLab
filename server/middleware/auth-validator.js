const { check, validationResult } = require("express-validator");

//register rules
exports.registerRules = () => [
  check("prenom", "prenom is required").notEmpty(),
  check("email", "email is required").notEmpty(),
  check("email", "check email again").isEmail(),
  check("password", "password is required and must be between 6 and 20 characters").isLength({ min: 6, max: 20 }),
  check("num_tel", "num_tel is required").notEmpty(),
  check("date_naissaince", "date_naissaince is required").notEmpty(),
  check("sexe", "sexe is required").notEmpty(),
  check("adresse", "adresse is required").notEmpty(),
];


//login rules
exports.loginRules = () => 
  [
    check("email", "email is required").notEmpty(),
    check("email", "check email again").isEmail(),
    check("password", "password must be more than 6").isLength({
      min: 6,
      max: 20,
    }),
  ];


exports.Validation = (req, res, next) => {
  const errors = validationResult(req);
  console.log(errors);
    if (!errors.isEmpty()) {
        return res.status(400).send({
            errors: errors.array().map((el) => ({
                msg: el.msg,
            })),
        });
    }
    next();
};