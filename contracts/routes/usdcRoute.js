const express = require("express");
const controller= require("../controllers/usdcController");

const router = express.Router();

// this endpoint retrieves the usdc balance of an address in the ethereum Sepolia network
router.get("/balance", controller.getSepoliaUsdcBalance)


module.exports = router;