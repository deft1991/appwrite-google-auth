import { account, OAuthProvider } from "./appwrite";

export const loginWithGoogle = () => {
  const redirectUrl = window.location.origin;
  account.createOAuth2Session(OAuthProvider.Google, redirectUrl, redirectUrl);
};

export const logoutUser = async () => {
  try {
    await account.deleteSession("current");
    window.location.href = window.location.origin;
  } catch (error) {
    console.error(error);
  }
};

export const getUser = async () => {
  try {
    return await account.get();
  } catch (error) {
    console.error(error);
  }
};
