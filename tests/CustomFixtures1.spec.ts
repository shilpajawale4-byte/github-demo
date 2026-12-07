//custom fixtures are used to create reusable test setup 
// and teardown logic that can be shared across multiple test files.
import { test as base } from "@playwright/test";

type MyFixtures = {
  username: string;
};

export const test = base.extend<MyFixtures>({
  username: async ({ }, use) => {
    // Setup logic for the fixture
    await use('tomsmith');//here we are using the username "tomsmith" as a fixture value
  } 
});