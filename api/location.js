import { getLocationState } from "./state.js";

export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  return res.json(getLocationState());
}
