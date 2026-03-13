import { test } from '../fixtures/base';
import { REGION_TEST_MAP } from '../config/regionTestMap';

const currentRegion = (process.env.REGION || 'MW').toUpperCase();

test.beforeEach(async ({ }, testInfo) => {

    const title = testInfo.title;

    // Extract T1, T2, T37 etc from test name
    const match = title.match(/^T\d+/);

    if (!match) {
        return;
    }

    const testId = match[0];

    const allowedTests = REGION_TEST_MAP[currentRegion] || [];

    const shouldSkip = !allowedTests.includes(testId);

    test.skip(shouldSkip, `Skipping ${testId} for region ${currentRegion}`);

});