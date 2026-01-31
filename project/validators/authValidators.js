const {body}=require("express-validator");

const signupValidator=[

    body("name")
        .isLength({min:3})
        .withMessage("Name must contain minimum 3 characters"),

    body("email")
        .isEmail()
        .withMessage("Valid email required")
        .normalizeEmail(),

    body("password")
        .isLength({min:8}).withMessage("Min 8 characters")
        .matches(/[A-Z]/).withMessage("Must contain uppercase letters")
        .matches(/\d/).withMessage("Must contain number")
        
]

const loginValidator=[

    body("email")
        .isEmail()
        .withMessage("Valid email required")
        .normalizeEmail(),
    
    body("password")
        .exists()
        .withMessage("Password required")

]


module.exports={signupValidator,loginValidator};