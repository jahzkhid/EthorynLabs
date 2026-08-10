// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title PredictionMarket
 * @notice EthorynLabs prediction market for real-world asset price direction (UP/DOWN).
 * @dev Owner resolves markets and winners claim proportional payouts from the losing pool.
 */
contract PredictionMarket {
    // -------------------------------------------------------------------------
    // Types
    // -------------------------------------------------------------------------

    enum Asset {
        GOLD,
        OIL,
        BTC,
        ETH
    }

    enum Direction {
        UP,
        DOWN
    }

    struct Market {
        uint256 id;
        Asset asset;
        address creator;
        uint256 endTime;
        uint256 totalUp;
        uint256 totalDown;
        bool resolved;
        Direction winningDirection;
    }

    // -------------------------------------------------------------------------
    // State
    // -------------------------------------------------------------------------

    address public owner;
    uint256 public nextMarketId;

    mapping(uint256 => Market) public markets;
    mapping(uint256 => mapping(address => mapping(Direction => uint256))) public bets;
    mapping(uint256 => mapping(address => bool)) public hasClaimed;

    // -------------------------------------------------------------------------
    // Events
    // -------------------------------------------------------------------------

    event MarketCreated(
        uint256 indexed marketId,
        Asset indexed asset,
        address indexed creator,
        uint256 endTime
    );

    event BetPlaced(
        uint256 indexed marketId,
        address indexed bettor,
        Direction direction,
        uint256 amount
    );

    event MarketResolved(
        uint256 indexed marketId,
        Direction winningDirection,
        uint256 totalUp,
        uint256 totalDown
    );

    event WinningsClaimed(
        uint256 indexed marketId,
        address indexed bettor,
        uint256 amount
    );

    // -------------------------------------------------------------------------
    // Modifiers
    // -------------------------------------------------------------------------

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    modifier marketExists(uint256 marketId) {
        require(marketId < nextMarketId, "Market does not exist");
        _;
    }

    // -------------------------------------------------------------------------
    // Constructor
    // -------------------------------------------------------------------------

    constructor() {
        owner = msg.sender;
    }

    // -------------------------------------------------------------------------
    // External functions
    // -------------------------------------------------------------------------

    /**
     * @notice Create a new prediction market for an asset price direction.
     * @param asset The real-world asset (GOLD, OIL, BTC, ETH).
     * @param endTime Unix timestamp after which betting is closed.
     */
    function createMarket(Asset asset, uint256 endTime) external returns (uint256 marketId) {
        require(endTime > block.timestamp, "End time must be in the future");

        marketId = nextMarketId++;
        markets[marketId] = Market({
            id: marketId,
            asset: asset,
            creator: msg.sender,
            endTime: endTime,
            totalUp: 0,
            totalDown: 0,
            resolved: false,
            winningDirection: Direction.UP // unused until resolved
        });

        emit MarketCreated(marketId, asset, msg.sender, endTime);
    }

    /**
     * @notice Place an ETH bet on whether the asset price will go UP or DOWN.
     * @param marketId The market to bet on.
     * @param direction UP or DOWN.
     */
    function placeBet(uint256 marketId, Direction direction)
        external
        payable
        marketExists(marketId)
    {
        require(msg.value > 0, "Bet amount must be greater than zero");

        Market storage market = markets[marketId];
        require(!market.resolved, "Market already resolved");
        require(block.timestamp < market.endTime, "Betting period has ended");

        bets[marketId][msg.sender][direction] += msg.value;

        if (direction == Direction.UP) {
            market.totalUp += msg.value;
        } else {
            market.totalDown += msg.value;
        }

        emit BetPlaced(marketId, msg.sender, direction, msg.value);
    }

    /**
     * @notice Resolve a market and record the winning direction. Only the owner may call this.
     * @param marketId The market to resolve.
     * @param winningDirection The direction that won (UP or DOWN).
     */
    function resolveMarket(uint256 marketId, Direction winningDirection)
        external
        onlyOwner
        marketExists(marketId)
    {
        Market storage market = markets[marketId];
        require(!market.resolved, "Market already resolved");
        require(block.timestamp >= market.endTime, "Betting period not ended");

        market.resolved = true;
        market.winningDirection = winningDirection;

        emit MarketResolved(marketId, winningDirection, market.totalUp, market.totalDown);
    }

    /**
     * @notice Claim winnings after a market has been resolved.
     * @param marketId The resolved market to claim from.
     */
    function claimWinnings(uint256 marketId) external marketExists(marketId) {
        Market storage market = markets[marketId];
        require(market.resolved, "Market not resolved");
        require(!hasClaimed[marketId][msg.sender], "Already claimed");

        uint256 winningBet = bets[marketId][msg.sender][market.winningDirection];
        require(winningBet > 0, "No winning bet");

        hasClaimed[marketId][msg.sender] = true;

        uint256 payout = _calculatePayout(market, winningBet);
        require(payout > 0, "Nothing to claim");

        (bool sent, ) = payable(msg.sender).call{value: payout}("");
        require(sent, "Transfer failed");

        emit WinningsClaimed(marketId, msg.sender, payout);
    }

    // -------------------------------------------------------------------------
    // View functions
    // -------------------------------------------------------------------------

    /**
     * @notice Preview the payout for a bettor on a resolved market.
     */
    function previewPayout(uint256 marketId, address bettor) external view returns (uint256) {
        Market storage market = markets[marketId];
        if (!market.resolved || hasClaimed[marketId][bettor]) {
            return 0;
        }

        uint256 winningBet = bets[marketId][bettor][market.winningDirection];
        if (winningBet == 0) {
            return 0;
        }

        return _calculatePayout(market, winningBet);
    }

    /**
     * @notice Return the full market struct.
     */
    function getMarket(uint256 marketId) external view marketExists(marketId) returns (Market memory) {
        return markets[marketId];
    }

    /**
     * @notice Return a user's bet amount for a given direction in a market.
     */
    function getBet(uint256 marketId, address bettor, Direction direction)
        external
        view
        returns (uint256)
    {
        return bets[marketId][bettor][direction];
    }

    // -------------------------------------------------------------------------
    // Internal functions
    // -------------------------------------------------------------------------

    /**
     * @dev Parimutuel payout: stake + proportional share of the losing pool.
     */
    function _calculatePayout(Market storage market, uint256 winningBet)
        internal
        view
        returns (uint256)
    {
        uint256 winningPool = market.winningDirection == Direction.UP
            ? market.totalUp
            : market.totalDown;
        uint256 losingPool = market.winningDirection == Direction.UP
            ? market.totalDown
            : market.totalUp;

        if (losingPool == 0) {
            return winningBet;
        }

        return winningBet + (winningBet * losingPool) / winningPool;
    }
}
