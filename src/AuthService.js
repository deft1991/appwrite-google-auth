import React, { useState, useEffect } from "react";
import { loginWithGoogle, logoutUser, getUser } from "./auth";

const AuthService = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkUser = async () => {
    setLoading(true);
    try {
      const userData = await getUser();
      setUser(userData);
    } catch (error) {
      setUser(null);
    }
    setLoading(false);
  };

  useEffect(() => {
    checkUser();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {user ? (
        <>
          <p>Welcome, {user.name}!</p>
          <button onClick={logoutUser}>Logout</button>
        </>
      ) : (
        <>
          <button onClick={loginWithGoogle}>Login with Google</button>
          <button onClick={checkUser}>Check Login</button>
          <p>
            After logging in with Google, if you see the Appwrite success page,
            return here and click "Check Login".
          </p>
        </>
      )}
    </div>
  );
};

export default AuthService;
