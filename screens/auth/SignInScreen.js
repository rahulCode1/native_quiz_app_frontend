import React, { useEffect } from "react";
import { Button, View } from "react-native";
import {
  GoogleSignin,
  GoogleSigninButton,
  statusCodes,
  isErrorWithCode,
} from "@react-native-google-signin/google-signin";

const SignInScreen = () => {
  useEffect(() => {
    GoogleSignin.configure({
      webClientId: process.env.EXPO_PUBLIC_WEB_CLIENT_ID,
      offlineAccess: true,
    });
  }, []);



  
  return <></>;
};

export default SignInScreen;
