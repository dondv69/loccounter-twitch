import { getLocationState, setLocationState } from "./state.js";

export default function handler(req, res) {
  const { key, loc } = req.query;

  if (loc !== undefined) {
    if (key !== process.env.SECRET_KEY) {
      return res.status(403).send("Nope");
    }

    const location = String(loc).trim() || "Ukendt";
    const state = setLocationState(location);

    res.setHeader("Cache-Control", "no-store");
    return res.send(`Location sat til: ${state.location}`);
  }

  res.setHeader("Cache-Control", "no-store");
  return res.json(getLocationState());
}
