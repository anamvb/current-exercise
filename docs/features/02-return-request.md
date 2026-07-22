# Feature 2: Return requests

## Story

As a shopper, I want to request the return of a product from one of my orders, with pickup at my home, so that I don't have to travel.

## Acceptance criteria

- Requested from the order detail (`/account/orders/[id]`), item by item.
- The reason is required, one of: "talla incorrecta", "no es lo que esperaba", "producto defectuoso", "otro".
- A request is created in state "solicitada" and the state is shown next to the order item.
- State transitions are out of scope: persisted and visible is enough.
