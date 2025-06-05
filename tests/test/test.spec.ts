import { test, expect } from '../fixtures/pomfixture';

test('Validate user search functionality by comparing API response with UI output.', 
  { tag: '@test' }, async ({ page, api, welcomePage,commonUtil}) => {
  await page.goto('/')
  const apiData = await api.getFollower("shaina");
  const htmlData = await welcomePage.searchFollowers("shaina");
  await commonUtil.compareData(apiData, htmlData)
});
