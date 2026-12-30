import { expect, test } from "@playwright/test";
import { eventsUrl, metadataUrl } from "../src/core/nyc-open-data";

test("the homepage shows the dataset update and events or the empty state", async ({ page }) => {
  const response = await page.goto("/", { waitUntil: "domcontentloaded" });
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { name: "NYC Permitted Events" })).toBeVisible();

  const metadata = page.getByRole("alert").filter({ hasText: "Data source Metadata" });
  await expect(metadata).toBeVisible();
  await expect(metadata).toContainText(/on:\s*\S.*\d{4}/);

  const count = page.getByRole("heading", { name: /^There are \d+ upcoming events\.$/ });
  const empty = page.getByText("No events found", { exact: true });
  await expect(count.or(empty)).toBeVisible();
  const cards = page.locator('[data-slot="card"]');
  if (await count.isVisible()) {
    const total = Number((await count.innerText()).match(/\d+/)?.[0]);
    expect(total).toBeGreaterThan(0);
    await expect(cards).toHaveCount(total);
  } else {
    await expect(cards).toHaveCount(0);
  }
});

// Astro fetches these on the server, so they won't appear in browser network events.
test("the parade query returns a list of usable events", async ({ request }) => {
  const response = await request.get(eventsUrl());
  await expect(response).toBeOK();
  const events = await response.json();
  expect(Array.isArray(events)).toBe(true);
  for (const event of events) {
    expect(event.event_name).toMatch(/\S/);
    expect(event.event_type).toBe("Parade");
    expect(Date.parse(event.start_date_time)).not.toBeNaN();
    expect(Date.parse(event.end_date_time)).not.toBeNaN();
  }
});

test("the dataset metadata includes a valid update date", async ({ request }) => {
  const response = await request.get(metadataUrl);
  await expect(response).toBeOK();
  const metadata = await response.json();
  expect(metadata.id).toBe("tvpp-9vvx");
  expect(Date.parse(metadata.dataUpdatedAt)).not.toBeNaN();
});
