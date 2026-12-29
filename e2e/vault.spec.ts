import { test, expect } from "@playwright/test";

test("vault supports Arabic search, English direction, and responsive widths", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("main.app-shell")).toHaveAttribute("dir", "rtl");
  await expect(page.getByRole("button", { name: /GitHub/ })).toBeVisible();

  await page.getByRole("textbox", { name: "ابحث في الخزنة" }).fill("github");
  await expect(page.getByRole("button", { name: /GitHub/ })).toBeVisible();
  await expect(page.getByRole("button", { name: /Google/ })).toHaveCount(0);

  await page.getByRole("button", { name: "English" }).click();
  await expect(page.locator("main.app-shell")).toHaveAttribute("dir", "ltr");
  await expect(page.getByRole("textbox", { name: "Search your vault" })).toBeVisible();

  for (const width of [320, 375, 430, 768, 1024, 1440, 1600]) {
    await page.setViewportSize({ width, height: 900 });
    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasHorizontalOverflow, `unexpected horizontal overflow at ${width}px`).toBe(false);
  }
});

test("demo items can be created, edited, and deleted", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /إضافة عنصر/ }).click();
  await page.getByLabel("اسم العنصر").fill("Test Account");
  await page.getByRole("textbox", { name: "اسم المستخدم" }).fill("tester@example.com");
  await page.getByLabel("الموقع أو النطاق").fill("example.com");
  await page.getByRole("button", { name: "إضافة للخزنة التجريبية" }).click();
  await expect(page.getByRole("heading", { name: "Test Account" })).toBeVisible();

  await page.getByRole("button", { name: "تعديل" }).click();
  await page.getByLabel("اسم العنصر").fill("Updated Account");
  await page.getByRole("button", { name: "حفظ التعديلات" }).click();
  await expect(page.getByRole("heading", { name: "Updated Account" })).toBeVisible();

  page.on("dialog", dialog => dialog.accept());
  await page.getByRole("button", { name: "حذف" }).click();
  await expect(page.getByRole("heading", { name: "Updated Account" })).toHaveCount(0);
});

test("password generator opens as a native dialog and closes with Escape", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /مولّد كلمات المرور/ }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const output = dialog.locator("input[readonly]");
  await expect(output).toHaveValue(/.{20}/);
  await page.getByRole("button", { name: "إنشاء جديد" }).click();
  await expect(output).toHaveValue(/.{20}/);
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
});

test("settings panel changes appearance and language", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "الإعدادات" }).click();
  await expect(page.getByRole("heading", { name: "الإعدادات", level: 2 })).toBeVisible();
  await page.getByRole("button", { name: "فاتح" }).click();
  await expect(page.locator("main.app-shell")).toHaveClass(/theme-light/);
  await page.getByRole("button", { name: "English" }).first().click();
  await expect(page.locator("main.app-shell")).toHaveAttribute("dir", "ltr");
});

test("security and device panels disclose unavailable demo capabilities", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "مركز الأمان" }).click();
  await expect(page.getByRole("heading", { name: "مركز الأمان", level: 2 })).toBeVisible();
  await expect(page.getByText("لا تُفحص كلمات مرور حقيقية هنا؛ لا توجد بيانات اعتماد محفوظة.")).toBeVisible();

  await page.getByRole("button", { name: "الأجهزة" }).click();
  await expect(page.getByRole("heading", { name: "الأجهزة", level: 2 })).toBeVisible();
  await expect(page.getByText("تسجيل الأجهزة والمزامنة غير متاحين في النسخة التجريبية.")).toBeVisible();
});


test("keyboard users can skip navigation and identify the active workspace", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "تجاوز إلى المحتوى" });
  await expect(skipLink).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();

  const settings = page.getByRole("button", { name: "الإعدادات" });
  await settings.click();
  await expect(settings).toHaveAttribute("aria-current", "page");
  await expect(page.getByRole("heading", { name: "الإعدادات", level: 2 })).toBeVisible();
});


test("native dialogs support keyboard navigation and restore focus to their launchers", async ({ page }) => {
  await page.goto("/");

  const generatorLauncher = page.getByRole("button", { name: /مولّد كلمات المرور/ });
  await generatorLauncher.click();
  const generator = page.getByRole("dialog", { name: "إنشاء كلمة مرور قوية" });
  await expect(generator).toBeVisible();
  await expect(generator.locator("input[readonly]")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(generator).not.toBeVisible();
  await expect(generatorLauncher).toBeFocused();

  const addLauncher = page.getByRole("button", { name: "إضافة عنصر" });
  await addLauncher.click();
  const addDialog = page.getByRole("dialog", { name: "إضافة عنصر تجريبي" });
  await expect(addDialog).toBeVisible();
  await expect(page.getByLabel("اسم العنصر")).toBeFocused();
  const dialogClose = addDialog.locator("button.icon-button");
  await page.keyboard.press("Shift+Tab");
  await expect(dialogClose).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByLabel("اسم العنصر")).toBeFocused();
  await addDialog.locator("form").getByRole("button", { name: "إلغاء" }).click();
  await expect(addDialog).not.toBeVisible();
  await expect(addLauncher).toBeFocused();
});

test("reduced-motion preference disables nonessential interface transitions", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const duration = await page.locator("main.app-shell").evaluate(element =>
    Number.parseFloat(getComputedStyle(element).transitionDuration),
  );
  expect(duration).toBeLessThanOrEqual(0.01);
});

test("accessibility preferences preserve usable controls in RTL and LTR", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  for (const locale of ["ar", "en"] as const) {
    if (locale === "en") {
      await page.getByRole("button", { name: "English" }).click();
    }
    await expect(page.locator("main.app-shell")).toHaveAttribute("dir", locale === "ar" ? "rtl" : "ltr");

    const controls = [
      page.getByRole("button", { name: locale === "ar" ? "إضافة عنصر" : "Add item" }),
      page.getByRole("button", { name: locale === "ar" ? /مولّد كلمات المرور/ : /Password generator/ }),
      page.getByRole("button", { name: locale === "ar" ? "تبديل المظهر" : "Toggle appearance" }),
      page.getByRole("button", { name: /GitHub/ }),
    ];

    for (const control of controls) {
      const box = await control.boundingBox();
      expect(box, "interactive control should be visible").not.toBeNull();
      expect(box!.width, "touch target width should be at least 44 CSS pixels").toBeGreaterThanOrEqual(44);
      expect(box!.height, "touch target height should be at least 44 CSS pixels").toBeGreaterThanOrEqual(44);
    }
  }
});

test("vault remains navigable with forced colors and more contrast preferences", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active", contrast: "more" });
  await page.goto("/");
  await expect.poll(() => page.evaluate(() => window.matchMedia("(forced-colors: active)").matches)).toBe(true);
  await expect.poll(() => page.evaluate(() => window.matchMedia("(prefers-contrast: more)").matches)).toBe(true);
  await expect(page.getByRole("button", { name: "إضافة عنصر" })).toBeVisible();
  await page.getByRole("button", { name: "الإعدادات" }).focus();
  await expect(page.getByRole("button", { name: "الإعدادات" })).toBeFocused();
});

test("vault content reflows at an equivalent 200 percent zoom viewport", async ({ page }) => {
  await page.setViewportSize({ width: 640, height: 900 });
  await page.goto("/");
  await page.evaluate(() => {
    document.documentElement.style.zoom = "2";
  });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(overflow, "content should reflow without horizontal page overflow at 200 percent zoom").toBe(false);
  await expect(page.getByRole("button", { name: "إضافة عنصر" })).toBeVisible();
});
