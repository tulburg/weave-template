export function log(...message: any[]) {
  const stack = new Error().stack,
    split = stack?.split("\n"),
    file = (s: string) => s.split("/")?.slice(-2).join("/").slice(0, -1);
  if (split && split.length >= 3)
    console.log(
      "[" + new Date().toLocaleString() + "]",
      message,
      file(split[2]),
    );
  else
    console.log(
      "[" + new Date().toLocaleString() + "]",
      message,
      file(split?.[split?.length - 1] || ""),
    );
}
