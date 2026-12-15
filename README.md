# Crucible

A full-stack, multi-game card platform featuring **Blackjack**, **Texas Hold'em Poker**, and **Dou Di Zhu** with Elo matchmaking and bot opponents.

## Development Roadmap
- [x] **Step 1:** Core deck engine (`src/deck.js`)
  - [x] Core 52-card deck generator (`createDeck`)
  - [x] Fisher-Yates shuffle algorithm (`shuffleDeck`)
  - [x] Dealing cards (`dealCards`) & card formatting (`formatCard`)
- [x] **Step 2:** Blackjack engine (`src/blackjack.js`)
  - [x] Card point values & hand scoring (handling soft/hard Aces as 1 or 11)
  - [x] Player actions (`Hit` and `Stand` logic)
  - [x] Dealer AI rules (auto-hit until reaching 17+)
  - [x] Win/loss/push evaluation & chip payouts
  - [x] Interactive terminal game loop (`readline/promises`)
    - [x] Bankroll tracking & bet input validation
    - [x] Initial deal & player `hit` / `stand` turn loop
    - [x] Dealer turn resolution, chip payout updates & play-again loop
- [ ] **Side Quest — Blackjack Web UI (`Next.js` + `Tailwind CSS`):** Set up basic website with playable Blackjack first
  - [x] Initialize Next.js + Tailwind CSS app & organize game logic into `engine/`
  - [x] Build layout
  - [ ] Create reusable `<PlayingCard />` component (suits, ranks, face-down card)
  - [ ] Build interactive Blackjack table UI wired to `engine/blackjack.js`
- [ ] **Step 3:** Texas Hold'em 7-card hand evaluator (`src/poker.js`)
  - [x] **3.1** Card rank values & frequency counter helpers
    - [x] Map card rank strings (`"2"`–`"Ace"`) to numeric values (`2`–`14`)
    - [x] Sort a 5-card hand from highest rank to lowest rank
    - [x] Build a rank frequency counter (hash map of how many times each rank appears)
    - [x] Build a suit frequency counter (hash map of how many times each suit appears)
  - [ ] **3.2** Flush & straight detection logic
    - [ ] Detect a Flush (all 5 cards share the same suit)
    - [ ] Detect a standard Straight (5 consecutive descending values)
    - [ ] Handle the Ace-low "Wheel" Straight edge case (`A-2-3-4-5`)
  - [ ] **3.3** 5-card hand classifier (`evaluate5CardHand`)
    - [ ] Identify Four of a Kind & Full House from rank counts
    - [ ] Identify Three of a Kind, Two Pair & One Pair from rank counts
    - [ ] Combine Flush, Straight, and Pair checks into a unified hand rank (`1`–`9`)
    - [ ] Return a structured result object (`{ rank, name, values }`) for tie-breaking
  - [ ] **3.4** 7-card best-hand finder & tie-breaker (`evaluate7CardHand`)
    - [ ] Generate all 21 possible 5-card combinations from 7 cards
    - [ ] Write a tie-breaker comparator (`compareHands`) for equal hand ranks & kickers
    - [ ] Loop through all 21 combinations to find and return the single strongest hand
- [ ] **Step 4:** Dou Di Zhu move validator (singles, straights, bombs)
- [ ] **Step 5:** Real-time multiplayer server & web UI

-There will be steps added as I code-

