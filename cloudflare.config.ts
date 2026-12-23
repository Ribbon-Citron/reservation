import { bindings, defineConfig, triggers } from "cf/config";

/**
 * Secret-like files were detected but not read or migrated: .dev.vars, .env, dist\server\.dev.vars. Only `secrets.required` entries are migrated.
 * @see https://developers.cloudflare.com/workers/configuration/secrets/
 */

export default defineConfig({
	worker: {
		name: "reservation",
		compatibilityDate: "2026-10-13",
		compatibilityFlags: [
			"global_fetch_strictly_public",
		],
		entrypoint: "./src/worker.ts",
		observability: {
			enabled: true,
		},
		triggers: [
			triggers.scheduled({
				schedule: "0 0 * * *",
			}),
		],
		env: {
			SESSION: bindings.kv({
				id: "add5b1d92d404404a61ce0e291772be9",
			}),
		},
	},
});
