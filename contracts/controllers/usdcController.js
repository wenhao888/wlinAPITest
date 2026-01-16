const ethers= require("ethers")
const asyncErrorHandler = require("../middlewares/helpers/asyncErrorHandler");


const usdc_address="0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238"

const erc20Abi = [
    "function balanceOf(address) view returns (uint256)",
    "function decimals() view returns (uint8)",
    "function symbol() view returns (string)",
];

const provider =   new ethers.providers.JsonRpcProvider("https://sepolia.infura.io/v3/5c21a0355c094f559fb93cfdf0f71a26");

exports.getSepoliaUsdcBalance = asyncErrorHandler( async function (req, res, next) {
    const { address } = req.query;

    if (!address) {
        let e= new Error("address is required")
        e.status = 400;
        throw e;
    }
    if (! ethers.utils.isAddress(address)) {
        let e= new Error("invalid address")
        e.status = 400;
        throw e;
    }

    const contract = new ethers.Contract(usdc_address, erc20Abi, provider);
    let result= await contract.balanceOf(address)
    let balance = result.toBigInt()/1_000_000n;
    console.log("balance: ", balance)

    res.json({
        status:200,
        balance: balance.toString(),
    })
})