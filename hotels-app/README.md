# StayFinder — Hotel Search App

A responsive hotel discovery web app built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**, integrated with the [Demo Hotels API](https://demohotelsapi.pythonanywhere.com/).

## Features

- Browse 499+ hotels across major Indian cities
- Search by hotel name or location
- Filter by city, price range, and rating
- Sort by price, rating, or name
- Paginated results
- Detailed hotel pages with photo gallery
- Fully responsive, mobile-friendly UI

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- React Router
- TanStack React Query
- Lucide React icons

## Project Structure

```
hotels-app/
├── src/
│   ├── api/           # API service layer
│   ├── components/    # Reusable UI components
│   │   ├── hotels/
│   │   ├── layout/
│   │   └── ui/
│   ├── lib/           # Utility functions
│   ├── pages/         # Route pages
│   └── types/         # TypeScript interfaces
├── public/
└── index.html
```

## Getting Started

```bash
cd hotels-app
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for Production

```bash
npm run build
npm run preview
```

## API Integration

Base URL: `https://demohotelsapi.pythonanywhere.com/hotels/`

| Endpoint | Description |
|----------|-------------|
| `GET /hotels/` | List all hotels with filters |
| `GET /hotels/:id/` | Get hotel details |

Supported query parameters: `search`, `location`, `min_price`, `max_price`, `min_rating`, `max_rating`, `order_by`, `limit`, `skip`

## Author

Final Frontend Assignment — Hotel Search Project
