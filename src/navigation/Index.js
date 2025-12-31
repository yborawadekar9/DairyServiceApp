import React from "react";
import Routes from "./Routes";
import { AuthProvider } from "../context/AuthContext";
import { UserProvider } from "../context/UserContext";
import { ServiceProvider } from "../context/ServiceContext";

const Providers = () => {
  return (
    // <AuthProvider>
      <ServiceProvider>
        <UserProvider>
          <Routes />
        </UserProvider>
      </ServiceProvider>
    // </AuthProvider>
  );
};

export default Providers;
