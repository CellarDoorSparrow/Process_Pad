export const nowIso = () => new Date().toISOString();

export const formatDateLabel = (value: string) =>
  new Date(value).toLocaleString([], {
    dateStyle: "medium",
    timeStyle: "short",
  });
