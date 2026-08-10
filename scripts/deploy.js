import { network } from "hardhat";

async function main() {
  const { ethers } = await network.create({
    network: "xLayerTestnet",
  });

  const [deployer] = await ethers.getSigners();
  console.log("Deploying PredictionMarket with account:", deployer.address);

  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", ethers.formatEther(balance), "OKB");

  const predictionMarket = await ethers.deployContract("PredictionMarket");
  await predictionMarket.waitForDeployment();

  const address = await predictionMarket.getAddress();
  console.log("PredictionMarket deployed to:", address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
