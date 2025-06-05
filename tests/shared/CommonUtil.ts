import { type Page } from "@playwright/test";
import { error } from "console";

export class CommonUtil{
  readonly page:Page;

  constructor(page:Page){
    this.page= page;
  }

  async getHtmlData(xpath:string){
    const allElement = await this.page.$$eval(xpath,
      (elements) => elements.map((el) => el.textContent ?? "")
    )
    console.log(allElement);
    return allElement;
  }

  async compareData(apiData: string[], htmlData: string[]){
    console.log("apidata", apiData);
    console.log("html", htmlData);
    if (JSON.stringify(apiData) === JSON.stringify(htmlData)){
      console.log ( "data matched!")
    }else{
      throw error ('data not matched :(')
    }
  }

};

export default CommonUtil;