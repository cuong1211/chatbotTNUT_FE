import axiosInstance from "../conflig/axiosInstanceold";
import { API_ENDPOINTS } from "../conflig/apiEndpoints";
import { IClassResponse } from "@/domain/interfaces/IClass";
import { ITeacherResponse } from "@/domain/interfaces/ITeacher";
import { IHocKyResponse, INhomToResponse, ISinhVienResponse } from "@/domain/interfaces/IPortalClass";

class ClassAPI {
  async getClassesByTeacher(_teacherId: string): Promise<IClassResponse> {
    const response = await axiosInstance.get<IClassResponse>(
      API_ENDPOINTS.CLASSES.GET_ALL,
      { params: { project_access: 2 } }
    );
    return response.data;
  }

  async getProfileTeacher(): Promise<ITeacherResponse> {
    const response = await axiosInstance.get<ITeacherResponse>(
      API_ENDPOINTS.TEACHER.GETPROFILE
    );
    return response.data;
  }

  async getHocKy(): Promise<IHocKyResponse> {
    const response = await axiosInstance.get<IHocKyResponse>(
      API_ENDPOINTS.TEACHER.GET_HOC_KY
    );
    return response.data;
  }

  async getNhomTo(hocKy: number): Promise<INhomToResponse> {
    const response = await axiosInstance.get<INhomToResponse>(
      API_ENDPOINTS.TEACHER.GET_NHOM_TO,
      { params: { hoc_ky: hocKy } }
    );
    return response.data;
  }

  async getSinhVien(idToHoc: string): Promise<ISinhVienResponse> {
    const response = await axiosInstance.get<ISinhVienResponse>(
      API_ENDPOINTS.TEACHER.GET_SINH_VIEN(idToHoc)
    );
    return response.data;
  }
}

export default new ClassAPI();
