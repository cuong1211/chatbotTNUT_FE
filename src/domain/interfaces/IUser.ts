import { IBaseEntity1, UserRole } from "./IEnum";

export interface IUser extends IBaseEntity1 {
  username: string;   // userName từ portal (mã SV/GV)
  email: string;      // principal từ portal
  role: UserRole;
  full_name: string;  // name từ portal
  portal_code: string; // id từ portal
  avatar?: string;
  phone?: string;
  is_active: boolean;
}