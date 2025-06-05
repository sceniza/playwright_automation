import { type Page } from "@playwright/test";
import {CommonUtil} from "../shared/CommonUtil"
import { selector } from "../fixtures/selector";

export class WelcomePage{
  readonly page:Page;
  private commonUtil: CommonUtil
  constructor(page:Page){
    this.page = page;
    this.commonUtil = new CommonUtil(page);
  };

  async searchFollowers(name:string): Promise<string[]>{
    await this.page.getByTestId('search-bar').fill(name);
    await this.page.getByRole('button', { name: 'search' }).click();
    await this.page.waitForResponse(
      (response) =>
        response.url() === `https://api.github.com/users/${name}/followers?per_page=100` &&
        response.status() === 200
    );
    const htmlData = await this.commonUtil.getHtmlData(selector.welcomePage.followers);
    return htmlData;
  }
}

export default WelcomePage;