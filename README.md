# ScaleSync

ScaleSync converts values across the categories listed in the interface, including length, temperature, weight, time, speed, area, pressure, volume, power, energy, force, angle, density, current, fuel consumption, data sizes, number systems, and currencies. The client updates the result as the value or unit selection changes.

The browser sends conversion requests to an Express endpoint. The backend uses factor tables for ratio-based units, dedicated formulas for temperature and fuel consumption, and base-aware parsing for binary, octal, decimal, and hexadecimal values. Currency conversion requests use the Frankfurter API; the other conversions run locally in the backend.

## Project layout

`frontend/src/Homepage.jsx` contains the converter view and its category controls. `frontend/src/data/categories.js` defines the units shown in the interface, and `frontend/src/utils` holds card colors. `backend/src/utils/convert.utils.js` dispatches conversions; `backend/src/data/conversions.js` contains the ratio tables; and `backend/src/utils/currency.utils.js` calls the exchange-rate service.

The client uses React, Vite, Axios, Lucide React, Tailwind CSS, and DaisyUI. The API uses Node.js, Express, Axios, and the Frankfurter currency endpoint.

## Run locally

Copy `backend/.env.example` to `backend/.env`. `PORT` defaults to 3000 and `CLIENT_URL` defaults to `http://localhost:5173`. `CURRENCY_API_URL` defaults to the Frankfurter latest-rates endpoint. Copy `frontend/.env.example` to `frontend/.env` if the API address changes.

From `Unit converter/backend`, run `npm install` and `npm run dev`. From `Unit converter/frontend`, run `npm install` and `npm run dev`. The API defaults to port 3000 and Vite normally uses port 5173.

## Limits

Currency conversion depends on the Frankfurter service and returns HTTP 503 when that service cannot be reached. Other categories do not need an external service. Number-system conversion accepts non-negative whole numbers.
