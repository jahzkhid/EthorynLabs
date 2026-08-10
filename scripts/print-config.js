import hre from "hardhat";

console.log("root:", hre.config.paths.root);
console.log("sources:", hre.config.paths.sources);

const files = await hre.solidity.getRootFilePaths({ scope: "contracts" });
console.log("root files:", files);
