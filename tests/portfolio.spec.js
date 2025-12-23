import { test, expect } from '@playwright/test';

// Base URL - production website
const BASE_URL = 'https://classy-dolphin-f1cbc9.netlify.app';

test.describe('Portfolio Website Tests', () => {
  
  test('Homepage loads successfully', async ({ page }) => {
    await page.goto(BASE_URL);
    
    await expect(page).toHaveTitle('PT Portfolio - Home');
    await expect(page.locator('h1')).toHaveText('Welcome to My Portfolio');
    await expect(page.locator('.subtitle')).toContainText('Test Automation Engineer');
    
    console.log('✅ Homepage loaded successfully');
  });
  
  test('Navigation bar has all links', async ({ page }) => {
    await page.goto(BASE_URL);
    
    await expect(page.locator('text=Home')).toBeVisible();
    await expect(page.locator('text=About')).toBeVisible();
    await expect(page.locator('text=Contact')).toBeVisible();
    
    console.log('✅ All navigation links present');
  });
  
  test('Stats cards display correct information', async ({ page }) => {
    await page.goto(BASE_URL);
    
    const statCards = page.locator('.stat-card');
    await expect(statCards).toHaveCount(3);
    
    await expect(statCards.nth(0)).toContainText('15+');
    await expect(statCards.nth(0)).toContainText('Years Experience');
    
    await expect(statCards.nth(1)).toContainText('6');
    await expect(statCards.nth(1)).toContainText('Scrum Teams Led');
    
    await expect(statCards.nth(2)).toContainText('35+');
    await expect(statCards.nth(2)).toContainText('Team Members');
    
    console.log('✅ All stats cards correct');
  });
  
  test('Skills section displays all skill cards', async ({ page }) => {
    await page.goto(BASE_URL);
    
    await expect(page.locator('.skills h2')).toHaveText('Core Skills');
    
    const skillCards = page.locator('.skill-card');
    await expect(skillCards).toHaveCount(4);
    
    await expect(skillCards.nth(0)).toContainText('Test Automation');
    await expect(skillCards.nth(1)).toContainText('CI/CD & DevOps');
    await expect(skillCards.nth(2)).toContainText('Programming');
    await expect(skillCards.nth(3)).toContainText('Methodologies');
    
    console.log('✅ All skill cards present');
  });
  
  test('Navigate to About page', async ({ page }) => {
    await page.goto(BASE_URL);
    
    await page.click('text=About');
    await page.waitForLoadState('networkidle');
    
    await expect(page.locator('h1')).toHaveText('About Me');
    await expect(page.locator('.about-section')).toContainText('Professional Background');
    
    console.log('✅ About page navigation works');
  });
  
  test('About page shows certifications', async ({ page }) => {
    await page.goto(`${BASE_URL}/about.html`);
    
    await expect(page.locator('.certifications h2')).toHaveText('Certifications');
    
    const certList = page.locator('.cert-list li');
    await expect(certList).toHaveCount(4);
    
    await expect(certList.nth(0)).toContainText('PSPO I');
    await expect(certList.nth(1)).toContainText('CSM');
    await expect(certList.nth(2)).toContainText('SAFe 5');
    await expect(certList.nth(3)).toContainText('ISTQB');
    
    console.log('✅ Certifications displayed correctly');
  });
  
  test('Navigate to Contact page', async ({ page }) => {
    await page.goto(BASE_URL);
    
    await page.click('text=Contact');
    await page.waitForLoadState('networkidle');
    
    await expect(page.locator('h1')).toHaveText('Get In Touch');
    
    console.log('✅ Contact page navigation works');
  });
  
  test('Contact form has all fields', async ({ page }) => {
    await page.goto(`${BASE_URL}/contact.html`);
    
    await expect(page.locator('#name')).toBeVisible();
    await expect(page.locator('#email')).toBeVisible();
    await expect(page.locator('#subject')).toBeVisible();
    await expect(page.locator('#message')).toBeVisible();
    await expect(page.locator('.submit-btn')).toBeVisible();
    
    console.log('✅ Contact form fields present');
  });
  
  test('Contact form submission works', async ({ page }) => {
    await page.goto(`${BASE_URL}/contact.html`);
    
    await page.fill('#name', 'Test User');
    await page.fill('#email', 'test@example.com');
    await page.fill('#subject', 'Automated Test');
    await page.fill('#message', 'This is a test message from Playwright automation.');
    
    await page.click('.submit-btn');
    
    await expect(page.locator('.form-message')).toBeVisible();
    await expect(page.locator('.form-message')).toContainText('Thank you');
    
    console.log('✅ Contact form submission successful');
  });
  
  test('Footer is present on all pages', async ({ page }) => {
    await page.goto(BASE_URL);
    await expect(page.locator('footer')).toContainText('PT Portfolio');
    
    await page.goto(`${BASE_URL}/about.html`);
    await expect(page.locator('footer')).toContainText('PT Portfolio');
    
    await page.goto(`${BASE_URL}/contact.html`);
    await expect(page.locator('footer')).toContainText('PT Portfolio');
    
    console.log('✅ Footer present on all pages');
  });
  
  test('Complete user journey: Home → About → Contact → Submit', async ({ page }) => {
    await page.goto(BASE_URL);
    await expect(page.locator('h1')).toContainText('Welcome');
    
    await page.click('text=About');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('h1')).toHaveText('About Me');
    
    await page.click('text=Contact');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('h1')).toHaveText('Get In Touch');
    
    await page.fill('#name', 'Journey Tester');
    await page.fill('#email', 'journey@test.com');
    await page.fill('#subject', 'End-to-End Test');
    await page.fill('#message', 'Testing complete user journey!');
    await page.click('.submit-btn');
    
    await expect(page.locator('.form-message')).toContainText('successfully');
    
    console.log('✅ Complete user journey successful');
  });
  test('Website is responsive on mobile', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    await page.goto(BASE_URL);
    
    // Check homepage still works on mobile
    await expect(page.locator('h1')).toContainText('Welcome');
    await expect(page.locator('.stat-card').first()).toBeVisible();
    
    console.log('✅ Website works on mobile viewport');
  });
});