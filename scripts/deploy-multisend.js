const hre = require("hardhat");

async function main() {
  const provider = hre.ethers.provider;
  const block = await provider.getBlock("latest");

  console.log("baseFeePerGas (latest block):", block.baseFeePerGas ? block.baseFeePerGas.toString() : "none");

  const baseFee = block.baseFeePerGas ? block.baseFeePerGas : hre.ethers.BigNumber.from("0");

  const maxPriorityFeePerGas = hre.ethers.utils.parseUnits("1", "gwei"); // 1 gwei

  const maxFeePerGas = baseFee.mul(2).add(maxPriorityFeePerGas);

  console.log("Using maxFeePerGas:", maxFeePerGas.toString());
  console.log("Using maxPriorityFeePerGas:", maxPriorityFeePerGas.toString());

  const MultiSend = await hre.ethers.getContractFactory("MultiSend");

  const multiSend = await MultiSend.deploy({ maxFeePerGas, maxPriorityFeePerGas });
  await multiSend.deployed();

  console.log("✅ MultiSend deployed to:", multiSend.address);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

