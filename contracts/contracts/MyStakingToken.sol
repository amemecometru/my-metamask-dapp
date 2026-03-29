// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract MyStakingToken is ERC20 {
    constructor() ERC20("My Staking Token", "STK") {
        _mint(msg.sender, 1_000_000 * 10 ** decimals()); // 1 million tokens
    }
}
