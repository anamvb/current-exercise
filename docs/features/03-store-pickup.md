# Feature 3: In-store pickup

## Story

As a shopper, I want to pick up my order at a store that has my size in stock, so that I don't wait for shipping.

## Acceptance criteria

- At checkout I can choose pickup at a store that has stock of every variant in the cart.
- The choice is persisted and visible afterwards (for example in the order detail).

## Context

- Store stock is not in the app: part of the work is importing `data/stores-stock.csv` (stores and stock per variant). The app's `online_stock` is warehouse stock, a separate thing.
