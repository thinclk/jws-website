import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const serverDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export function getCliPath() {
  const arg = process.argv.find((value) => value.startsWith("--path="));
  return arg ? arg.slice("--path=".length) : process.env.npm_config_path || "";
}

export function resolveServerPath(inputPath) {
  if (!inputPath) {
    return "";
  }
  return path.isAbsolute(inputPath) ? inputPath : path.resolve(serverDir, "..", inputPath);
}

export function toFileUrl(filePath) {
  return pathToFileURL(filePath).href;
}
