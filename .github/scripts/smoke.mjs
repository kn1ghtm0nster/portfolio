// Browser smoke test for the built site served under /portfolio/.
// Usage: node .github/scripts/smoke.mjs http://127.0.0.1:4173
import { chromium } from "playwright";

const origin = process.argv[2] ?? "http://127.0.0.1:4173";
const base = `${origin}/portfolio/`;

const browser = await chromium.launch();
const page = await browser.newPage();

const problems = [];
page.on("pageerror", (err) => problems.push(`page error: ${err.message}`));
page.on("response", (res) => {
	if (res.url().startsWith(origin) && res.status() >= 400) {
		problems.push(`${res.status()} ${res.url()}`);
	}
});

try {
	await page.goto(base, { waitUntil: "networkidle" });
	await page.getByText("Quintanilla").first().waitFor({ timeout: 10000 });
	console.log("OK: home page rendered at", base);

	await page.locator('a[href="/portfolio/contact"]').first().click();
	await page.getByText("Information").first().waitFor({ timeout: 10000 });
	if (new URL(page.url()).pathname !== "/portfolio/contact") {
		problems.push(`unexpected URL after navigation: ${page.url()}`);
	}
	console.log("OK: in-app navigation reached", page.url());
} finally {
	await browser.close();
}

if (problems.length > 0) {
	throw new Error(`Smoke test failed:\n${problems.join("\n")}`);
}
console.log("Smoke test passed: no failed local requests or page errors.");
