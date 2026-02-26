const mongoose = require("mongoose");

const loanSchema = new mongoose.Schema({
    borrowerId: String,
    lenderId: String,
    amount: Number,
    interestRate: Number,
    termMonths: Number,
    status: {
        type: String,
        default: "Pending"
    }
});

module.exports = mongoose.model("Loan", loanSchema);