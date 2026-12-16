# Cambridge Accreditation System – Task 2 (Angular Setup)

## Run Locally
```bash
npm install
ng serve
```
Open `http://localhost:4200`.

## Production Build
```bash
ng build
```

## Implemented Features
- Standalone Angular components (`Navbar`, `Footer`, `Home`, `TrainingCenters`, `Trainers`, `NotFound`)
- Angular Router (`/`, `/training-centers`, `/trainers`, `**`)
- TypeScript models (`TrainingCenter`, `Trainer`) and mock data (6 centers, 6 trainers)
- Dynamic rendering with `@for` and `@if`
- Public accreditation filtering (Active centers only; Active trainers linked to Active centers only)
- Live case-insensitive search with empty-state messages
- Responsive desktop & mobile layout with automatic footer year
