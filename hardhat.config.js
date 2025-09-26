require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

const { PRIVATE_KEY } = process.env;

module.exports = {
  solidity: "0.8.24",
  networks: {
    uomi_testnet: {
      url: "https://turing.uomi.ai",
      chainId: 4386,
      accounts: PRIVATE_KEY ? [PRIVATE_KEY] : [],
      gas: "auto"
    },
  },
};

