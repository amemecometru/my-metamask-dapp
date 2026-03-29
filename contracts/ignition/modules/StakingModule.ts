import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("StakingModule", (m) => {
  // Deploy our wrapper tokens (battle-tested pattern)
  const stakingToken = m.contract("MyStakingToken");
  const rewardToken = m.contract("MyRewardToken");

  // Deploy the Staking contract
  const staking = m.contract("Staking", [
    stakingToken,   // _stakingToken
    rewardToken     // _rewardToken
  ]);

  // Optional: Give the deployer some initial reward tokens for testing
  m.call(rewardToken, "transfer", [m.getAccount(0), 1_000_000n * 10n ** 18n]);

  return {
    stakingToken,
    rewardToken,
    staking,
  };
});

