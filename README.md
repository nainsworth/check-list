# check-list

Nick's wish list, built with React and Vite and hosted on Vercel.

## Edit the list

All items live in [`src/data/list.js`](src/data/list.js). Each category is a key holding an array of items:

```js
tech: [
  { name: "Raspberry Pi 5", description: "", price: "$89.59", url: "https://..." },
],
```

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Deploy

Vercel deploys automatically when changes are pushed to `main`.
