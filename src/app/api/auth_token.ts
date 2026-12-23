import {
  exchangeNpssoForAccessCode,
  exchangeAccessCodeForAuthTokens,
  getUserTitles
} from "psn-api";

export async function fetchPsnData() {
  const npsso = process.env.PSN_NPSSO;
  if (!npsso) { 
    throw new Error("Missing PSN_NPSSO environment variable");
  }

  //1. Exchange npsso for an access code 
  const accessCode = await exchangeNpssoForAccessCode(npsso);

  //2. Exchange the access code for auth tokens
  const authorization = await exchangeAccessCodeForAuthTokens(accessCode);

  // pass auth object to psn api endpoint
}