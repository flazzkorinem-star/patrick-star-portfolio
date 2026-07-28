const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function internalHref(path: string) {
  return `${basePath}${path}`;
}
