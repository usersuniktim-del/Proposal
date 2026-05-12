import { test, expect } from '@playwright/test';

test.use({
  viewport: { width: 450, height: 900 },
});

test('end-to-end healthcare delivery flow', async ({ page }) => {
  await page.goto('http://localhost:5173');

  // Wait for the app to be hydrated
  await page.waitForSelector('text=What do you need today?');

  // 1. Patient: Add medication and place order
  const plusButtons = page.locator('button:has(.lucide-plus), button:has-text("+")');
  await plusButtons.nth(0).click();
  await plusButtons.nth(1).click();

  // Open cart
  await page.locator('button:has(.lucide-shopping-cart)').click();
  await expect(page.locator('text=Your Cart')).toBeVisible();

  // Place order - Hide navigation role switcher to avoid interception during test
  await page.evaluate(() => {
    const nav = document.querySelector('nav.fixed.bottom-0');
    if (nav) nav.style.display = 'none';
  });

  await page.click('button:has-text("Place Delivery Order")');
  await expect(page.locator('text=Order Placed!')).toBeVisible();

  // Bring back nav
  await page.evaluate(() => {
    const nav = document.querySelector('nav.fixed.bottom-0');
    if (nav) nav.style.display = 'flex';
  });

  // Check order appears in recent orders
  await expect(page.locator('text=Recent Orders')).toBeVisible();
  const orderIdElement = page.locator('span.text-slate-400').first();
  const orderId = await orderIdElement.innerText();
  console.log('Order ID:', orderId);

  // 2. Pharmacy: Mark order as ready
  await page.click('button:has-text("Pharmacy")');
  await expect(page.locator('text=Action Required')).toBeVisible();
  await expect(page.locator(`text=${orderId}`)).toBeVisible();
  await page.click('button:has-text("Mark as Ready for Pickup")');

  // 3. Driver: Pick up and deliver
  await page.click('button:has-text("Driver")');
  await expect(page.locator('text=Available for Pickup')).toBeVisible();
  await page.click('button:has-text("Start Pickup")');

  await expect(page.locator('text=Current Task')).toBeVisible();
  await expect(page.locator('text=IN TRANSIT')).toBeVisible();
  await page.click('button:has-text("Complete Delivery")');

  // 4. Verification: Check completed status
  await expect(page.locator('text=Completed Today')).toBeVisible();
  await page.click('button:has-text("Patient")');
  await expect(page.locator('span:has-text("delivered")')).toBeVisible();
});
