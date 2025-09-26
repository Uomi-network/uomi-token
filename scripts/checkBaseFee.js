const hre = require("hardhat");

async function main() {
  const block = await hre.ethers.provider.getBlock("latest");
  console.log("baseFeePerGas:", block.baseFeePerGas ? block.baseFeePerGas.toString() : "none");
}

main().catch((e)=>{ console.error(e); process.exit(1); });

