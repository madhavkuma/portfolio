# DeskKit and Support Desk
Use Node.js 22. Run npm ci, npm run build and npm start. Open http://127.0.0.1:4180 and use the navigation to switch demos.
Run node test.js with Chrome installed to check checkout and ticket persistence in an isolated temporary folder.
Default storage uses local orders.json and tickets.json. Use demo data only. Optional MongoDB mode uses MONGO_URI and the portfolio_demo database. This adapter has not been tested with a live database.
These single-user demos have no authentication or real payments. Keep the server local.
