import { expect, inject, test } from "vitest";

test("home returns 200 and includes the project label", async () => {
  const response = await fetch(new URL("/", inject("baseUrl")), {
    redirect: "manual",
    signal: AbortSignal.timeout(5000),
  });

  expect(response.status).toBe(200);
  expect(await response.text()).toContain("UM PROJETO PARA APRENDER");
});

test("a nonexistent path returns 404", async () => {
  const response = await fetch(
    new URL("/this-page-does-not-exist", inject("baseUrl")),
    { redirect: "manual", signal: AbortSignal.timeout(5000) },
  );

  expect(response.status).toBe(404);
  await response.text();
});
