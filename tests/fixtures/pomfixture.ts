import {test as baseTest, Page} from "@playwright/test";
import CommonUtil from "../shared/CommonUtil"
import API from "../pages/API"
import WelcomePage from "../pages/WelcomePage"

type pages = {
  commonUtil:CommonUtil;
  api:API;
  welcomePage:WelcomePage;
}

export const testPages = baseTest.extend<pages & {baseURL:string}>({
  commonUtil:async({page}, use)=>{
    await use(new CommonUtil(page));
  },
  api:async({}, use)=>{
    await use (new API());
  },
  welcomePage:async({page}, use)=>{
    await use(new WelcomePage(page));
  }
})

export const test = testPages;
export const expect = test.expect;