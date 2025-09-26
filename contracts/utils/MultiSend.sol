// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

/// @title MultiSend Utility
/// @notice Send ERC20 tokens to multiple recipients in a single transaction.
contract MultiSend {
    event MultiSent(address indexed token, address indexed sender, uint256 total);

    function multiSend(
        address token,
        address[] calldata recipients,
        uint256[] calldata amounts
    ) external {
        require(recipients.length == amounts.length, "Length mismatch");

        uint256 total = 0;
        for (uint256 i = 0; i < recipients.length; i++) {
            IERC20(token).transferFrom(msg.sender, recipients[i], amounts[i]);
            total += amounts[i];
        }

        emit MultiSent(token, msg.sender, total);
    }
}

