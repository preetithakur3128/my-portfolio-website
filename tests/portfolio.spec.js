import { test, expect } from '@playwright/test';

// Base URL - our local server
const BASE_URL = 'http://127.0.0.1:8000';

test.describe('Portfolio Website Tests', () => {
  
  test('Homepage loads successfully', async ({ page }) => {
    // Navigate to homepage
    await page.goto(BASE_URL);
    
    // Check title
    await expect(page).toHaveTitle('PT Portfolio - Home');
    
    // Check main heading
    await expect(page.locator('h1')).toHaveText('Welcome to My Portfolio');
    
    // Check subtitle
    await expect(page.locator('.subtitle')).toContainText('Test Automation Engineer');
    
    console.log('✅ Homepage loaded successfully');
  });
  
  test('Navigation bar has all links', async ({ page }) => {
    await page.goto(BASE_URL);
    
    // Check navigation links exist
    await expect(page.locator('a[href="index.html"]')).toBeVisible();
    await expect(page.locator('a[href="about.html"]')).toBeVisible();
    await expect(page.locator('a[href="contact.html"]')).toBeVisible();
    
    console.log('✅ All navigation links present');
  });
  
  test('Stats cards display correct information', async ({ page }) => {
    await page.goto(BASE_URL);
    
    // Check stats cards
    const statCards = page.locator('.stat-card');
    await expect(statCards).toHaveCount(3);
    
    // Check specific stats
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
    
    // Check skills section
    await expect(page.locator('.skills h2')).toHaveText('Core Skills');
    
    // Check skill cards
    const skillCards = page.locator('.skill-card');
    await expect(skillCards).toHaveCount(4);
    
    // Verify skill titles
    await expect(skillCards.nth(0)).toContainText('Test Automation');
    await expect(skillCards.nth(1)).toContainText('CI/CD & DevOps');
    await expect(skillCards.nth(2)).toContainText('Programming');
    await expect(skillCards.nth(3)).toContainText('Methodologies');
    
    console.log('✅ All skill cards present');
  });
  
  test('Navigate to About page', async ({ page }) => {
    await page.goto(BASE_URL);
    
    // Click About link
    await page.click('a[href="about.html"]');
    
    // Check URL changed
    await expect(page).toHaveURL(`${BASE_URL}/about.html`);
    
    // Check title
    await expect(page).toHaveTitle('PT Portfolio - About');
    
    // Check content
    await expect(page.locator('h1')).toHaveText('About Me');
    await expect(page.locator('.about-section')).toContainText('Professional Background');
    
    console.log('✅ About page navigation works');
  });
  
  test('About page shows certifications', async ({ page }) => {
    await page.goto(`${BASE_URL}/about.html`);
    
    // Check certifications section
    await expect(page.locator('.certifications h2')).toHaveText('Certifications');
    
    // Check certification list
    const certList = page.locator('.cert-list li');
    await expect(certList).toHaveCount(4);
    
    // Verify specific certifications
    await expect(certList.nth(0)).toContainText('PSPO I');
    await expect(certList.nth(1)).toContainText('CSM');
    await expect(certList.nth(2)).toContainText('SAFe 5');
    await expect(certList.nth(3)).toContainText('ISTQB');
    
    console.log('✅ Certifications displayed correctly');
  });
  
  test('Navigate to Contact page', async ({ page }) => {
    await page.goto(BASE_URL);
    
    // Click Contact link
    await page.click('a[href="contact.html"]');
    
    // Check URL changed
    await expect(page).toHaveURL(`${BASE_URL}/contact.html`);
    
    // Check title
    await expect(page).toHaveTitle('PT Portfolio - Contact');
    
    // Check content
    await expect(page.locator('h1')).toHaveText('Get In Touch');
    
    console.log('✅ Contact page navigation works');
  });
  
  test('Contact form has all fields', async ({ page }) => {
    await page.goto(`${BASE_URL}/contact.html`);
    
    // Check form fields exist
    await expect(page.locator('#name')).toBeVisible();
    await expect(page.locator('#email')).toBeVisible();
    await expect(page.locator('#subject')).toBeVisible();
    await expect(page.locator('#message')).toBeVisible();
    await expect(page.locator('.submit-btn')).toBeVisible();
    
    console.log('✅ Contact form fields present');
  });
  
  test('Contact form submission works', async ({ page }) => {
    await page.goto(`${BASE_URL}/contact.html`);
    
    // Fill form
    await page.fill('#name', 'Test User');
    await page.fill('#email', 'test@example.com');
    await page.fill('#subject', 'Automated Test');
    await page.fill('#message', 'This is a test message from Playwright automation.');
    
    // Submit form
    await page.click('.submit-btn');
    
    // Check success message
    await expect(page.locator('.form-message')).toBeVisible();
    await expect(page.locator('.form-message')).toContainText('Thank you! Your message has been sent successfully');
    
    // Verify form was reset
    await expect(page.locator('#name')).toHaveValue('');
    
    console.log('✅ Contact form submission successful');
  });
  
  test('Footer is present on all pages', async ({ page }) => {
    // Check homepage
    await page.goto(BASE_URL);
    await expect(page.locator('footer')).toContainText('PT Portfolio');
    
    // Check about page
    await page.goto(`${BASE_URL}/about.html`);
    await expect(page.locator('footer')).toContainText('PT Portfolio');
    
    // Check contact page
    await page.goto(`${BASE_URL}/contact.html`);
    await expect(page.locator('footer')).toContainText('PT Portfolio');
    
    console.log('✅ Footer present on all pages');
  });
  
  test('Complete user journey: Home → About → Contact → Submit', async ({ page }) => {
    // Start at homepage
    await page.goto(BASE_URL);
    await expect(page.locator('h1')).toHaveText('Welcome to My Portfolio');
    
    // Navigate to About
    await page.click('a[href="about.html"]');
    await expect(page.locator('h1')).toHaveText('About Me');
    
    // Navigate to Contact
    await page.click('a[href="contact.html"]');
    await expect(page.locator('h1')).toHaveText('Get In Touch');
    
    // Fill and submit form
    await page.fill('#name', 'Journey Tester');
    await page.fill('#email', 'journey@test.com');
    await page.fill('#subject', 'End-to-End Test');
    await page.fill('#message', 'Testing complete user journey!');
    await page.click('.submit-btn');
    
    // Verify success
    await expect(page.locator('.form-message')).toContainText('successfully');
    
    console.log('✅ Complete user journey successful');
  });
});