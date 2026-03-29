/**
 * generic.spec.js -- SelfHeal Generic Login Flow
 * Tests the checkout page login form with broken selectors.
 *
 * Run with:
 *   node bin/selfheal.js run tests/generic.spec.js
 */

import { healClick, healFill, healNavigate } from '../src/sdk/index.js';

export default async function genericTest(page, { serverUrl }) {
    console.log('\n  SelfHeal Generic Login Test');
    console.log('  ----------------------------');
    console.log(`  Target: ${serverUrl}\n`);

    // Step 1: Navigate to checkout page
    console.log('  Step 1/4 - Navigate to checkout page');
    try {
        await healNavigate(page, `${serverUrl}/pages/checkout-page.html`, {
            intent: 'Navigate to the checkout page to begin the login flow',
        });
        console.log('  [OK] Navigated');
    } catch (err) {
        console.log(`  [FAIL] Navigate: ${err.message.split('\n')[0]}`);
    }

    // Step 2: Fill email (broken selector: #user-email doesn't exist)
    console.log('\n  Step 2/4 - Fill email');
    try {
        await healFill(page, '#auth-user-email', 'testuser@example.com', {
            intent: 'Fill the email address field in the authentication form',
        });
        console.log('  [OK] Email filled');
    } catch (err) {
        console.log(`  [FAIL] Email fill: ${err.message.split('\n')[0]}`);
    }

    // Step 3: Fill password (broken selector: #user-pass doesn't exist)
    console.log('\n  Step 3/4 - Fill password');
    try {
        await healFill(page, '#auth-user-pass', 'testpassword123', {
            intent: 'Fill the password field in the authentication form',
        });
        console.log('  [OK] Password filled');
    } catch (err) {
        console.log(`  [FAIL] Password fill: ${err.message.split('\n')[0]}`);
    }

    // Step 4: Click login button (broken selector: #login-submit doesn't exist)
    console.log('\n  Step 4/4 - Click login button');
    try {
        await healClick(page, '#btn-authenticate', {
            intent: 'Submit the login form by clicking the authenticate button',
        });
        console.log('  [OK] Login clicked');
    } catch (err) {
        console.log(`  [FAIL] Login click: ${err.message.split('\n')[0]}`);
    }

    console.log('\n  ----------------------------');
    console.log('  Generic login flow complete.\n');
}
