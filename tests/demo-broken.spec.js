/**
 * demo-broken.spec.js -- SelfHeal Live Demo Test
 * Uses the local checkout page with intentionally broken selectors.
 *
 * Run with:
 *   node bin/selfheal.js run tests/demo-broken.spec.js
 */

import { healClick, healFill, healNavigate } from '../src/sdk/index.js';

export default async function demoTest(page, { serverUrl }) {
    console.log('\n  SelfHeal Live Demo');
    console.log('  ----------------------------\n');

    // Step 1: Navigate to the local checkout page
    console.log('  Step 1/4 - Navigate to checkout page');
    await healNavigate(page, `${serverUrl}/pages/checkout-page.html`, {
        intent: 'Navigate to the checkout page to begin the demo',
    });
    console.log('  [OK] Navigated');

    // Step 2: Fill email (BROKEN: #email-input doesn't exist, real is #auth-user-email)
    console.log('\n  Step 2/4 - Fill email (Broken Selector)');
    try {
        await healFill(page, '#auth-user-email', 'demo@selfheal.dev', {
            intent: 'Fill the email address field in the login form',
        });
        console.log('  [OK] Email filled (Healed!)');
    } catch (err) {
        console.log(`  [FAIL] Email fill: ${err.message.split('\n')[0]}`);
    }

    // Step 3: Fill password (BROKEN: #pwd doesn't exist, real is #auth-user-pass)
    console.log('\n  Step 3/4 - Fill password (Broken Selector)');
    try {
        await healFill(page, '#auth-user-pass', 'demo-password', {
            intent: 'Fill the password field in the login form',
        });
        console.log('  [OK] Password filled (Healed!)');
    } catch (err) {
        console.log(`  [FAIL] Password fill: ${err.message.split('\n')[0]}`);
    }

    // Step 4: Click submit (BROKEN: #submit-btn doesn't exist, real is #btn-authenticate)
    console.log('\n  Step 4/4 - Click login button (Broken Selector)');
    try {
        await healClick(page, '#btn-authenticate', {
            intent: 'Submit the login form by clicking the authenticate button',
        });
        console.log('  [OK] Login clicked (Healed!)');
    } catch (err) {
        console.log(`  [FAIL] Login click: ${err.message.split('\n')[0]}`);
    }

    console.log('\n  ----------------------------');
    console.log('  Demo complete.\n');
}
