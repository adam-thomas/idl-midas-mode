
const QUOTES = [
    "One PasteCoin will be worth 0.000005 British pounds!",
    "Invest in $PASTE now and gain the ability to vote on who shoves the next wave!",
    "$PASTE token holders will be able to mint Bored Viper Mid Club NFTs with a unique combination of beautiful cosmetics!",
]

export const getRandomQuote = () => {
    const quoteIndex = Math.floor(Math.random() * QUOTES.length);
    return QUOTES[quoteIndex];
}
