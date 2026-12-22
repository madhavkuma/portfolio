# Portfolio demos
Use the live browser demos at https://madhavkuma.github.io/portfolio/lab/ and https://madhavkuma.github.io/portfolio/lab/subnet.html. These AI-assisted demos calculate locally. Tickets last for one tab session. Checkout is simulated.

Full-stack versions are in source. Use Node 22. Run node server.js in SubnetLab. In PortfolioApps run npm ci, npm run build and npm start. Read each README for ports and tests. Keep these development servers local.

To rebuild the static React demo, run npx esbuild browser.jsx --bundle --minify --outfile=../../bundle.js from source/PortfolioApps after npm ci.
