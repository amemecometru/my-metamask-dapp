import { defineConfig } from "hardhat/config";
import hardhatToolboxViem from "@nomicfoundation/hardhat-toolbox-viem";
import hardhatIgnitionViem from "@nomicfoundation/hardhat-ignition-viem";

export default defineConfig({
  solidity: {
    version: "0.8.28",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
    },
  },

  // Explicit plugins — required in Hardhat 3
  plugins: [
    hardhatToolboxViem,
    hardhatIgnitionViem,
  ],

  networks: {
    hardhat: {
      type: "edr-simulated",
      chainType: "l1",
      mining: {
        auto: true,
        interval: 1000,
      },
    },
    sepolia: {
      type: "http",
      chainType: "l1",
      url: "https://rpc.sepolia.org",
    },
  },

  ignition: {
    requiredConfirmations: 1,
  },
});
