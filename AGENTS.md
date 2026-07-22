# Codely Atelier

Codely Atelier retail app (storefront + admin): Next.js 16 (App Router) + PostgreSQL in Docker, DDD/hexagonal architecture.

## Architecture

- `src/app/`: App Router routes, server actions and per-route styles.
- `src/contexts/backend/`: business logic by context (`products`, `checkout`, `orders`, `users`), each with `domain/application/infrastructure`; manual DI in `shared/infrastructure/RetailContainer.ts`.
- `src/contexts/frontend/`: `design-system/` (Codely design system) and `retail/` (app sections and UI).
- `database/`: `schema.sql` and `seed.sql`.

## Commands

- `npm test`: unit tests (Vitest). There is no linter configured.

## Documentation

Before working on an area, read its doc in `docs/`:

- `docs/architecture/`: project layout, screens and hexagonal architecture.
- `docs/sql-database/`: data model.
- `docs/testing/`: unit and integration testing strategy.
- `docs/dev-tooling/`: development commands.
