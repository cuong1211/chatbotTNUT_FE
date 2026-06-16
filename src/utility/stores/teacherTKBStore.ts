import { create } from "zustand";
import ClassAPI from "@/infra/api/teacher/teacherAPI";
import { IHocKy, INhomTo, ISinhVien } from "@/domain/interfaces/IPortalClass";
import { handleApiError } from "../lib/errorHandler";
import { IApiError } from "../lib/IError";

interface TeacherTKBState {
  danhSachHocKy: IHocKy[];
  selectedHocKy: number | null;
  danhSachNhomTo: INhomTo[];
  selectedNhomTo: INhomTo | null;
  danhSachSinhVien: ISinhVien[];

  isLoadingHocKy: boolean;
  isLoadingNhomTo: boolean;
  isLoadingSinhVien: boolean;
  error: IApiError | null;

  fetchHocKy: () => Promise<void>;
  fetchNhomTo: (hocKy: number) => Promise<void>;
  fetchSinhVien: (idToHoc: string) => Promise<void>;
  selectHocKy: (hocKy: number) => void;
  selectNhomTo: (nhomTo: INhomTo) => void;
  clearError: () => void;
  reset: () => void;
}

export const useTeacherTKBStore = create<TeacherTKBState>()((set) => ({
  danhSachHocKy: [],
  selectedHocKy: null,
  danhSachNhomTo: [],
  selectedNhomTo: null,
  danhSachSinhVien: [],
  isLoadingHocKy: false,
  isLoadingNhomTo: false,
  isLoadingSinhVien: false,
  error: null,

  fetchHocKy: async () => {
    try {
      set({ isLoadingHocKy: true, error: null });
      const res = await ClassAPI.getHocKy();
      set({ danhSachHocKy: res.data, isLoadingHocKy: false });
    } catch (err) {
      set({ error: handleApiError(err), isLoadingHocKy: false });
    }
  },

  fetchNhomTo: async (hocKy: number) => {
    try {
      set({ isLoadingNhomTo: true, error: null, danhSachNhomTo: [], selectedNhomTo: null, danhSachSinhVien: [] });
      const res = await ClassAPI.getNhomTo(hocKy);
      set({ danhSachNhomTo: res.data, isLoadingNhomTo: false });
    } catch (err) {
      set({ error: handleApiError(err), isLoadingNhomTo: false });
    }
  },

  fetchSinhVien: async (idToHoc: string) => {
    try {
      set({ isLoadingSinhVien: true, error: null });
      const res = await ClassAPI.getSinhVien(idToHoc);
      set({ danhSachSinhVien: res.data, isLoadingSinhVien: false });
    } catch (err) {
      set({ error: handleApiError(err), isLoadingSinhVien: false });
    }
  },

  selectHocKy: (hocKy: number) => set({ selectedHocKy: hocKy }),

  selectNhomTo: (nhomTo: INhomTo) => set({ selectedNhomTo: nhomTo }),

  clearError: () => set({ error: null }),

  reset: () => set({
    selectedHocKy: null,
    danhSachNhomTo: [],
    selectedNhomTo: null,
    danhSachSinhVien: [],
  }),
}));
