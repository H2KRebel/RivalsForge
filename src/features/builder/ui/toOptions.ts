/** Turns a list like ["Vanguard", "Duelist"] into radio/select options. */
export const toOptions = (values: readonly string[]) =>
  values.map((value) => ({ value, label: value }));
