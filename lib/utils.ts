export const cn = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(" ");

export const formatINR = (n: number) => `₹${n.toLocaleString("en-IN")}`;
