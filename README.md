# GitHub User Search Testing

## Overview

This project aims to test the GitHub user search functionality by validating both the API and UI results. It ensures that the search results returned by the GitHub API match those displayed in the UI when a user searches for GitHub usernames.

## Structure

### Folders

- **Fixtures**: Contains consolidated classes for reusable components. By using fixtures, we centralize all necessary classes in one place to avoid redundancy in test files. This helps keep the test files clean and allows for easy reuse of code across different tests.

- **Pages**: Houses all the methods used for searching GitHub users and retrieving the search results from the UI. This folder contains the core search functionality and interaction with the GitHub UI elements, such as input fields, buttons, and search results.

- **API**: Manages the payloads for API requests, including the GET requests that retrieve user search data. This folder is responsible for ensuring that API calls are structured correctly and return the necessary data (user IDs) to be compared with the UI results.

- **Tests**: Contains the test scripts that validate the functionality of the GitHub user search. The tests include both API validation (ensuring the correct user data is retrieved) and UI validation (ensuring the displayed results match the API response).

### Files

#### Fixture Classes

The **Fixtures** folder contains reusable test components that manage state and setup across the test suite. Instead of re-writing the setup for each test, the fixture classes help keep everything organized.

- **Fixture Example**: If your tests require logging in to GitHub before performing a search, you would have a `LoginFixture` class that handles this setup. This way, every test can simply reference the fixture and proceed with tests without worrying about repetitive setup tasks.

#### SearchPage Methods

The **Pages** folder houses methods responsible for interacting with the GitHub UI. For example, the `searchFollowers()` method would accept a query (such as a username), simulate typing it into the search bar, and trigger the search action.

- **Search Method Example**: The `searchFollowers()` method collects all displayed usernames from the search results after performing a search and returns them as an array for comparison.

#### API Payloads

The **API** folder holds all the necessary payloads for API calls. The key function here is to send a GET request to GitHub's search endpoint and store the results (such as user IDs and names) in an array for later comparison.

- **API Payload Example**: A `getFollower()` method sends a GET request to GitHub's API with a specific query string and fetches a list of user IDs, which will later be compared against the UI search results.

#### Test Scripts

The **Tests** folder contains the scripts that define the validation logic.

- **Test Script Example**: One of the scripts could compare the results from the API and UI by:
  1. Sending a GET request to the GitHub API to get user IDs.
  2. Performing a search in the GitHub UI and extracting the displayed usernames.
  3. Comparing the results from both sources to ensure consistency.

## Installation

```bash
npm init playwright@latest
```
