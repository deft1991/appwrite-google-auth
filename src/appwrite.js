import { Client, Account, OAuthProvider } from "appwrite";

const client = new Client();
client
  //   .setEndpoint('https://<REGION>.cloud.appwrite.io/v1')// The Appwrite API endpoint
  .setEndpoint(process.env.REACT_APP_APPWRITE_ENDPOINT)
  .setProject(process.env.REACT_APP_APPWRITE_PROJECT_ID);

export const account = new Account(client);
export { OAuthProvider };
