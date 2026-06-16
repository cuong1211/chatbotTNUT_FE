export interface IHocKy {
  hoc_ky: number;
  ten_hoc_ky: string;
  ngay_bat_dau_hk: string;
  ngay_ket_thuc_hk: string;
}

export interface IHocKyResponse {
  success: boolean;
  data: IHocKy[];
}

export interface INhomTo {
  id_to_hoc: string;
  ma_mon: string;
  ten_mon: string;
  so_tc: string;
  nhom_to: string;
  ten_lop: string;
  thu: number;
  tbd: number;
  so_tiet: number;
  tu_gio: string;
  den_gio: string;
  phong: string;
  gv: string;
  ngay_bat_dau: string;
  ngay_ket_thuc: string;
  sl_dk: number;
}

export interface INhomToResponse {
  success: boolean;
  data: INhomTo[];
}

export interface ISinhVien {
  id_sinh_vien: string;
  ma_sinh_vien: string;
  ho_lot: string;
  ten: string;
  ngay_sinh: string;
  ma_lop: string;
  ten_lop: string;
  dien_thoai: string;
  e_mail: string;
}

export interface ISinhVienResponse {
  success: boolean;
  data: ISinhVien[];
}
