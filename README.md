# loccounter-twitch

Simple Twitch/OBS browser-source overlay for showing a location text and updating it from a secret URL.

## Endpoints

- Overlay: `/overlay`
- Read current location: `/location`
- Update location: `/setloc?key=SECRET_KEY&loc=Kobenhavn`

## Environment variables

- `SECRET_KEY`: required for updates.
- `DEFAULT_LOCATION`: optional default text. Falls back to `Ukendt`.

## Local dev

```bash
npm install
npm start
```

Open `http://localhost:3000/overlay` as the overlay.

Update it with:

```bash
http://localhost:3000/setloc?key=YOUR_SECRET&loc=Kobenhavn
```

## Deploy

Deploy on Vercel and set `SECRET_KEY` in the project environment variables.

Note: this app keeps the current location in server memory. That is enough for a small lightweight overlay, but a serverless instance can reset when Vercel cold-starts or scales. Add a database/KV store later if the location must survive restarts.
