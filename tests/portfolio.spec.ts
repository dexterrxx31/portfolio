import { expect, test } from "@playwright/test";

const driveResumeUrl =
  "https://drive.google.com/uc?export=download&id=1LcE_9l2NX2pn9ur5zXEzsKoQFwcTpfIz";

test.beforeEach(async ({ context, baseURL }) => {
  const origin = new URL(baseURL ?? "").origin;
  await context.route("**/*", (route) =>
    new URL(route.request().url()).origin === origin
      ? route.continue()
      : route.abort(),
  );
});

test("first visit exposes projects and the resume with the boot sequence closed", async ({ page }) => {
  await page.goto("./");
  const hero = page.locator("#hero");
  const projects = hero.getByRole("link", { name: "View Projects" });
  const resume = hero.getByRole("link", { name: "Download Resume" });
  const boot = hero.getByRole("button", { name: "Show boot sequence" });

  await expect(hero.getByText("Backend Engineer · Python, Java, AWS")).toBeVisible();
  await expect(projects).toBeInViewport();
  await expect(resume).toBeInViewport();
  await expect(boot).toHaveAttribute("aria-expanded", "false");
  await expect(hero.getByText(/Booting riyan-os/)).toHaveCount(0);

  await boot.press("Enter");
  await expect(hero.getByText(/Reached target Multi-User System/)).toBeVisible();
  await hero.getByRole("button", { name: "Hide boot sequence" }).press("Enter");
  await expect(hero.getByText(/Booting riyan-os/)).toHaveCount(0);

  await projects.click();
  await expect(page).toHaveURL(/#projects$/);
});

test("the hero, navigation, and terminal link to the Drive resume download", async ({ context, page }) => {
  await context.route(driveResumeUrl, (route) =>
    route.fulfill({
      contentType: "application/pdf",
      headers: { "content-disposition": 'attachment; filename="riyan-ahmad-resume.pdf"' },
      body: "%PDF-1.4\n",
    }),
  );

  await page.goto("./");
  const resume = page.getByRole("link", { name: "Download Resume" });
  await expect(resume).toHaveAttribute("href", driveResumeUrl);
  await expect(page.getByRole("link", { name: "CV", exact: true })).toHaveAttribute("href", driveResumeUrl);

  const heroDownload = page.waitForEvent("download");
  await resume.click();
  expect((await heroDownload).suggestedFilename()).toBe("riyan-ahmad-resume.pdf");

  const terminalDownload = page.waitForEvent("download");
  const input = page.getByRole("textbox", { name: "Terminal input" });
  await input.fill("resume");
  await input.press("Enter");
  expect((await terminalDownload).url()).toBe(driveResumeUrl);
});

test.describe("motion enabled", () => {
  test.use({ reducedMotion: "no-preference" });

  test("the first project link works while the globe is still loading", async ({ page }) => {
    const globeAsset = /\/assets\/Globe-.*\.js$/;
    await page.route(globeAsset, () => {
      // Keep the decorative globe pending for the entire first-visit check.
    });
    const globeRequested = page.waitForRequest(globeAsset);
    await page.goto("./", { waitUntil: "domcontentloaded" });
    await globeRequested;
    await page.getByRole("link", { name: "View Projects" }).click();
    await expect(page).toHaveURL(/#projects$/);
  });

  test("the globe paints with WebGL disabled", async ({ page }) => {
    await page.addInitScript(() => {
      const getContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = new Proxy(getContext, {
        apply(target, receiver, args) {
          if (String(args[0]).includes("webgl")) return null;
          return Reflect.apply(target, receiver, args);
        },
      });
    });
    await page.goto("./");
    const globe = page.locator("#hero canvas");
    await expect(globe).toBeVisible();
    await expect.poll(() => globe.evaluate((canvas: HTMLCanvasElement) => {
      const context = canvas.getContext("2d");
      const pixels = context?.getImageData(0, 0, canvas.width, canvas.height).data;
      return pixels?.some((value, index) => index % 4 === 3 && value > 0);
    })).toBe(true);
  });

  test("the hero keeps its static background when canvas is unavailable", async ({ page }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));
    await page.addInitScript(() => {
      HTMLCanvasElement.prototype.getContext = () => null;
    });
    await page.goto("./");
    await expect(page.locator("#hero canvas")).toBeAttached();
    await expect(page.locator("#hero .bg-grid")).toBeVisible();
    await page.getByRole("link", { name: "View Projects" }).click();
    await expect(page).toHaveURL(/#projects$/);
    expect(pageErrors).toEqual([]);
  });
});

test("project cards open by title, body and keyboard, and return focus on close", async ({ page }) => {
  await page.goto("./");
  const projects = page.locator("#projects");
  const flagship = projects.getByRole("button", { name: "showrunner", exact: true });
  const flagshipDialog = page.getByRole("dialog", { name: "showrunner" });
  const closeFlagship = flagshipDialog.getByRole("button", { name: "Close project details" });
  await expect(flagship).toHaveCSS("cursor", "none");
  await flagship.click();
  await expect(closeFlagship).toBeFocused();
  await expect(closeFlagship).not.toHaveCSS("cursor", "none");
  await page.keyboard.press("Tab");
  await expect(flagshipDialog.getByRole("link", { name: "Code", exact: true })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(flagshipDialog).toBeHidden();
  await expect(flagship).toBeFocused();
  await expect(flagship).toHaveCSS("cursor", "none");

  const streamVault = projects.getByRole("button", { name: "StreamVault", exact: true });
  const streamVaultDialog = page.getByRole("dialog", { name: "StreamVault" });
  // Dispatch a pointer click through the card's stretched button.
  await projects.getByText(/Uploads enter a background processing pipeline/).click({ force: true });
  await expect(streamVaultDialog).toBeVisible();
  await page.mouse.click(5, 5);
  await expect(streamVaultDialog).toBeHidden();
  await expect(streamVault).toBeFocused();

  await streamVault.press("Enter");
  await expect(streamVaultDialog).toBeVisible();
  await streamVaultDialog.getByRole("button", { name: "Close project details" }).click();
  await expect(streamVault).toBeFocused();
});

test("terminal only consumes forward Tab when it can complete a command", async ({ page }) => {
  await page.goto("./");
  const input = page.getByRole("textbox", { name: "Terminal input" });

  await input.fill("he");
  await input.press("Tab");
  await expect(input).toBeFocused();
  await expect(input).toHaveValue("help");
  await input.press("Enter");
  await expect(page.getByText("Available commands:", { exact: true })).toBeVisible();
  await input.press("Tab");
  await expect(input).not.toBeFocused();

  await input.fill("unmatched input");
  await input.press("Tab");
  await expect(input).not.toBeFocused();

  await input.fill("he");
  await input.press("Shift+Tab");
  await expect(input).not.toBeFocused();
  await expect(input).toHaveValue("he");
});

test("Photos highlights while the gallery loads and the lightbox restores focus", async ({ page }) => {
  const originalRequests: string[] = [];
  page.on("request", (request) => {
    if (/\/photos\/photo-\d+\.jpg$/.test(request.url())) originalRequests.push(request.url());
  });
  let releaseGallery = () => {};
  const galleryCanLoad = new Promise<void>((resolve) => {
    releaseGallery = resolve;
  });

  await page.route(/\/assets\/Photography-.*\.js$/, async (route) => {
    await galleryCanLoad;
    await route.continue();
  });

  try {
    await page.goto("./", { waitUntil: "domcontentloaded" });
    const navigation = page.getByRole("navigation");
    const photosLink = navigation.getByRole("link", { name: "Photos", exact: true });
    await photosLink.click();
    await expect(page).toHaveURL(/#photography$/);
    await expect(photosLink).toHaveAttribute("aria-current", "location");
  } finally {
    releaseGallery();
  }

  const firstPhoto = page.getByRole("button", { name: "View Cotton-Candy Sky" });
  const thumbnail = firstPhoto.getByRole("img", { name: "Cotton-Candy Sky" });
  await firstPhoto.scrollIntoViewIfNeeded();
  await expect(thumbnail).toHaveAttribute("src", /\/photos\/thumbs\/photo-16\.webp$/);
  await expect(thumbnail).toHaveJSProperty("naturalWidth", 640);
  expect(originalRequests).toEqual([]);
  await firstPhoto.press("Enter");
  const firstDialog = page.getByRole("dialog", { name: "Cotton-Candy Sky", exact: true });
  await expect(firstDialog.getByRole("button", { name: "Close photo" })).toBeFocused();
  await expect(firstDialog.getByRole("img")).toHaveJSProperty("naturalWidth", 1200);
  await page.keyboard.press("ArrowLeft");
  const lastDialog = page.getByRole("dialog", { name: "Bare Canopy", exact: true });
  await expect(lastDialog).toBeVisible();
  await lastDialog.getByRole("button", { name: "Next photo" }).click();
  await expect(firstDialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(firstDialog).toBeHidden();
  await expect(firstPhoto).toBeFocused();
});

test("the showrunner case study has a direct URL and loads its demo", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("link", { name: "Case study", exact: true }).click();
  await expect(page).toHaveURL(/\/portfolio\/showrunner\/$/);
  await page.reload();
  await expect(page.getByRole("heading", { name: "showrunner", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "3. Build playlist" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Source on GitHub" })).toHaveAttribute("href", "https://github.com/dexterrxx31/showrunner");

  const demo = page.locator("video");
  const poster = await demo.evaluate((video: HTMLVideoElement) => video.poster);
  expect((await page.request.get(poster)).ok()).toBe(true);
  await demo.evaluate((video: HTMLVideoElement) => {
    video.preload = "metadata";
    video.load();
  });
  await expect(demo).toHaveJSProperty("videoWidth", 480);
  await page.getByRole("link", { name: "Back to projects" }).click();
  await expect(page).toHaveURL(/\/portfolio\/#projects$/);
});

test.describe("mobile navigation", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

  test("photos are reachable through the menu on a narrow screen", async ({ page }) => {
    await page.goto("./");
    await expect(page.getByRole("link", { name: "View Projects" })).toBeInViewport();
    await expect(page.getByRole("link", { name: "Download Resume" })).toBeInViewport();

    const menu = page.getByRole("button", { name: "Toggle menu" });
    await menu.tap();
    await expect(menu).toHaveAttribute("aria-expanded", "true");
    await page.getByRole("link", { name: "Photos", exact: true }).tap();
    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await expect(page).toHaveURL(/#photography$/);
    const gallery = page.locator("#photography");
    await expect(gallery.getByRole("heading", { level: 2 })).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  });

  test("the case study and its demo fit a narrow screen", async ({ page }) => {
    await page.goto("showrunner/");
    await expect(page.getByRole("heading", { name: "showrunner", exact: true })).toBeVisible();
    await expect(page.locator("video")).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  });
});

test("contact validation and retry work with delivery mocked", async ({ page }) => {
  let submissions = 0;
  await page.route("https://api.web3forms.com/submit", async (route) => {
    submissions += 1;
    expect(route.request().postData()).toContain("Synthetic browser test");
    await route.fulfill({
      status: submissions === 1 ? 400 : 200,
      headers: { "access-control-allow-origin": "*" },
      json: { success: submissions > 1 },
    });
  });

  await page.goto("./");
  const form = page.locator("#contact form");
  const submit = form.getByRole("button", { name: "send message" });
  await submit.click();
  await expect(form.getByText("message is required")).toBeVisible();
  expect(submissions).toBe(0);

  await form.getByRole("textbox", { name: "Your name" }).fill("Browser test");
  await form.getByRole("textbox", { name: "Your email" }).fill("tester@example.test");
  const message = form.getByRole("textbox", { name: "Your message" });
  await message.fill("Synthetic browser test");
  await submit.click();
  await expect(form.getByText("something went wrong")).toBeVisible();
  await expect(message).toHaveValue("Synthetic browser test");

  await submit.click();
  await expect(form.getByText(/Message sent/)).toBeVisible();
  await expect(message).toHaveValue("");
  expect(submissions).toBe(2);
});
