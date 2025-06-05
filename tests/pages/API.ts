import { type APIResponse, request, expect } from "@playwright/test";

class API{
  private response!: APIResponse;
  baseURL:string;
  constructor(){
    this.baseURL = "https://api.github.com"
    

  };

  async getFollower(name: string):Promise<string[]> {
    // Send GET request to fetch followers
    const context = await request.newContext();
    console.log(`${this.baseURL}/users/${name}/followers?per_page=100`)
  
    this.response = await context.get(`${this.baseURL}/users/${name}/followers?per_page=100`);
    
    // Check if the response is successful (status 200)
    expect(this.response.ok()).toBeTruthy(); 

    // Parse the JSON data from the response
    const followers = await this.response.json();
    // Extract and return the login values
    const logins:string[] = followers.map((follower: { login: string }) => follower.login);
    console.log(logins)
    return logins
  }
}

export default API;