// Solana Sniper Bot Configuration
// V2.0 - Optimized for Raydium

module.exports = {
    // WALLET SETTINGS
    // Make sure this wallet has at least 0.5 SOL for sniping!
    PRIVATE_KEY: "4udHUGMXQsa543heUpjt6QNybwc7rWWEghqqaBH3TkEPGQhKBH8zRMjv2UEEqnFfmqFZ7vfEoARazKuB4HKQJway",
    
    // TRADING SETTINGS
    BUY_AMOUNT: 0.1, // SOL
    SLIPPAGE: 15, // %
    AUTO_SELL: true,
    RPC_URL: "https://api.mainnet-beta.solana.com"
};
