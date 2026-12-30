import { test, expect } from "@playwright/test";
import { committedRow, openRoomWithComposer } from "./example-room";

test("plain composer accepts one multiline fill and explicit send", async ({ page }) => {
  await openRoomWithComposer(page);
  const input = page.getByRole("textbox", { name: "Message", exact: true });
  const tag = "plain-composer-smoke";
  const draft = tag + "\nSecond line with @muse and Umlaut ÄÖÜ.\n" + "Longer text. ".repeat(35);
  await expect(input).toHaveCount(1);
  await expect(input).toBeEditable();
  await input.fill(draft);
  await expect(input).toHaveValue(draft);
  await expect(page.getByRole("combobox", { name: "Message" })).toHaveCount(0);
  await page.getByTestId("send-message-button").click();
  await expect(committedRow(page, tag)).toHaveCount(1);
  await expect(input).toHaveValue("");
});
