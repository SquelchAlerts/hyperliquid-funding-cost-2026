# What it cost to hold a long on Hyperliquid in 2026

Every hourly funding payment of 2026 (January 1 to December 24, UTC) for 10 coins, added up.

**Free calculator:** https://squelchalerts.github.io/hyperliquid-funding-cost-2026/

![Funding cost by coin](card_funding_1224.png)

| Coin | Net paid by a $10,000 long | % of position | Hours longs got paid | Most expensive month |
|---|---|---|---|---|
| HYPE | $918 | 9.18% | 10.2% | June ($115) |
| LINK | $898 | 8.97% | 8.9% | August ($113) |
| ZEC | $659 | 6.59% | 13.7% | August ($146) |
| BNB | $594 | 5.94% | 20.2% | August ($96) |
| ETH | $574 | 5.74% | 18.2% | September ($84) |
| BTC | $559 | 5.59% | 19.9% | July ($80) |
| DOGE | $536 | 5.36% | 24.7% | September ($110) |
| SUI | $435 | 4.35% | 27.4% | September ($113) |
| XRP | $213 | 2.13% | 35.5% | September ($92) |
| SOL | $105 | 1.05% | 34.9% | August ($74) |

Data to Dec 24, 2026, 11:00 AM Central.

## Files

- `daily_funding_2026.csv`: funding per coin per UTC day, in percent of the position
- `hourly_funding_2026.csv`: the raw hourly rates
- `fetch.js`: the script that downloads the rates from Hyperliquid's public API

## Method

Source: Hyperliquid `fundingHistory`. We add the hourly rates for a position kept at the same dollar size. Real positions change size with price, so your total will differ. Fees, slippage and price gains or losses are not included. When funding is negative, shorts pay longs.

## Who made this

[Squelch](https://squelchalerts.com), a Telegram bot for funding, liquidation, whale and news alerts. [Try it free for 24 hours](https://t.me/SquelchAlertsBot?start=gh_funding_1224).

This shows what happened, not what will happen. Not financial advice. Not affiliated with Hyperliquid. Data free to use with a link back (CC BY 4.0).
