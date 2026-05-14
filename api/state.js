const DEFAULT_LOCATION = "Ukendt";

if (!globalThis.__loccounterState) {
  globalThis.__loccounterState = {
    location: process.env.DEFAULT_LOCATION || DEFAULT_LOCATION,
    updatedAt: new Date().toISOString(),
  };
}

export function getLocationState() {
  return globalThis.__loccounterState;
}

export function setLocationState(location) {
  globalThis.__loccounterState = {
    location,
    updatedAt: new Date().toISOString(),
  };

  return globalThis.__loccounterState;
}
