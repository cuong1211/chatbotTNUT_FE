// domain/interfaces/ITeacher.ts
import { GradeLevel, IBaseEntity } from "./IEnum";

export interface IUserBasic {
  _id: string;
  username: string;    // userName từ portal (mã GV)
  email: string;       // principal từ portal
  full_name: string;   // name từ portal
  portal_code: string; // id từ portal
  avatar?: string;
  phone?: string;
}

export interface ITeacher extends IBaseEntity {
  user_id: string;
  teacher_code: string;
  code: string;
  bio?: string;
  avatar?: string;
  specialization?: string[];
  grade_levels_taught?: GradeLevel[];
  school_name?: string;
}

export interface ITeacherResponseData {
  _id: string;
  user_id: IUserBasic;
  teacher_code: string; // userName từ portal
  code: string;         // id từ portal
  bio?: string;
  avatar?: string;
  specialization?: string[];
  grade_levels_taught?: GradeLevel[];
  school_name?: string;
  created_at: string;
  updated_at: string;
}

// ✅ Response wrapper
export interface ITeacherResponse {
  success: boolean;
  message: string;
  data: ITeacherResponseData; // ✅ Đảm bảo field này có tên là "data"
}