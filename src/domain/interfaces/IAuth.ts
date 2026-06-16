import { IUser } from "./IUser";

export interface ILoginRequest {
  username: string;
  password: string;
}


export interface IAuthResponse {
  success: boolean;
  message: string;
  data: {
    accessToken: string;
    user: IUser;
  }
}





