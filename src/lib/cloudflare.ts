import "server-only";

import { getCloudflareContext } from "@opennextjs/cloudflare";

export function getCloudflareEnv() {
  return getCloudflareContext().env;
}

export function getDb() {
  return getCloudflareEnv().DB;
}
