# Crucible

A full-stack, multi-game card platform featuring **Blackjack**, **Texas Hold'em Poker**, and **Dou Di Zhu** with Elo matchmaking and bot opponents.

## Development Roadmap
- [x] **Step 1:** Core deck engine (`src/deck.js`)
  - [x] Core 52-card deck generator (`createDeck`)
  - [x] Fisher-Yates shuffle algorithm (`shuffleDeck`)
  - [x] Dealing cards (`dealCards`) & card formatting (`formatCard`)
- [ ] **Step 2:** Blackjack engine (`src/blackjack.js`)
  - [x] Card point values & hand scoring (handling soft/hard Aces as 1 or 11)
  - [x] Player actions (`Hit` and `Stand` logic)
  - [x] Dealer AI rules (auto-hit until reaching 17+)
  - [x] Win/loss/push evaluation & chip payouts
  - [ ] Interactive terminal game loop (`readline/promises`)
    - [x] Bankroll tracking & bet input validation
    - [x] Initial deal & player `hit` / `stand` turn loop
    - [ ] Dealer turn resolution, chip payout updates & play-again loop
- [ ] **Step 3:** Texas Hold'em 7-card hand evaluator
- [ ] **Step 4:** Dou Di Zhu move validator (singles, straights, bombs)
- [ ] **Step 5:** Real-time multiplayer server & web UI

-There will be steps added as I code-

