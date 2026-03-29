export const CONTRACT_ADDRESSES = {
  staking: "0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9" as const,
  stakingToken: "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512" as const,
  rewardToken: "0x5FbDB2315678afecb367f032d93F642f64180aa3" as const,
} as const;

export const LOCAL_CHAIN_ID = 31337;

export const STAKING_ABI = [
  "function stake(uint256 amount) external",
  "function withdraw(uint256 amount) external",
  "function getReward() external",
  "function earned(address account) view returns (uint256)",
  "function balances(address) view returns (uint256)",
] as const;

export const ERC20_ABI = [
  "function approve(address spender, uint256 amount) external returns (bool)",
  "function allowance(address owner, address spender) view returns (uint256)",
  "function balanceOf(address account) view returns (uint256)",
] as const;

