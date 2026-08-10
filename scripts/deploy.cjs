const hre = require("hardhat");

async function main() {
  console.log("Deploying PredictionMarket to X Layer testnet...");
  
  const PredictionMarket = await hre.ethers.getContractFactory("PredictionMarket");
  const predictionMarket = await PredictionMarket.deploy();
  
  await predictionMarket.waitForDeployment();
  
  const address = await predictionMarket.getAddress();
  console.log("PredictionMarket deployed to:", address);
  console.log("Save this address - you will need it!");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
