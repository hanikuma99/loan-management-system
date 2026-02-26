const router = require("express").Router();
const Loan = require("../models/Loan");

router.post("/create", async (req, res) => {
    const loan = new Loan(req.body);
    await loan.save();
    res.json({ message: "Loan created successfully" });
});

router.get("/", async (req, res) => {
    const loans = await Loan.find();
    res.json(loans);
});

module.exports = router;