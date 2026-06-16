import { useEffect } from "react";
import { useTeacherTKBStore } from "@/utility/stores/teacherTKBStore";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen,
  Clock,
  MapPin,
  Users,
  CalendarDays,
  Loader2,
  ChevronRight,
} from "lucide-react";
import { toast } from "sonner";
import Assignment from "@/@core/components/dashboard/teacher/Assignment";
import StudentGrade from "@/@core/components/dashboard/teacher/StudentGrade";
import Quiz from "@/@core/components/dashboard/teacher/Quiz";
import Document from "@/@core/components/dashboard/teacher/Document";
import { DashboardClass } from "@/@core/components/dashboard/teacher/dashboard_class";
import { INhomTo } from "@/domain/interfaces/IPortalClass";

const THU_MAP: Record<number, string> = {
  2: "Thứ 2", 3: "Thứ 3", 4: "Thứ 4",
  5: "Thứ 5", 6: "Thứ 6", 7: "Thứ 7", 8: "Chủ nhật",
};

const TeacherClasses = () => {
  const {
    danhSachHocKy, selectedHocKy,
    danhSachNhomTo, selectedNhomTo,
    danhSachSinhVien,
    isLoadingHocKy, isLoadingNhomTo, isLoadingSinhVien,
    error,
    fetchHocKy, fetchNhomTo, fetchSinhVien,
    selectHocKy, selectNhomTo,
    clearError,
  } = useTeacherTKBStore();

  // Load danh sách học kỳ khi mount
  useEffect(() => {
    fetchHocKy();
  }, [fetchHocKy]);

  useEffect(() => {
    if (error) {
      toast.error(error.message || "Có lỗi xảy ra");
      clearError();
    }
  }, [error, clearError]);

  const handleHocKyChange = (value: string) => {
    const hocKy = Number(value);
    selectHocKy(hocKy);
    fetchNhomTo(hocKy);
  };

  const handleSelectNhomTo = (nhomTo: INhomTo) => {
    selectNhomTo(nhomTo);
    fetchSinhVien(nhomTo.id_to_hoc);
  };

  return (
    <div className="space-y-3 p-1">
      {/* ── Bộ lọc học kỳ ── */}
      <div className="flex items-center gap-3 bg-white border rounded-xl px-4 py-3 shadow-sm">
        <CalendarDays className="w-5 h-5 text-gray-400 shrink-0" />
        <span className="text-sm font-medium text-gray-700 shrink-0">Học kỳ:</span>
        {isLoadingHocKy ? (
          <Loader2 className="w-4 h-4 animate-spin text-gray-400" />
        ) : (
          <Select
            value={selectedHocKy?.toString() ?? ""}
            onValueChange={handleHocKyChange}
          >
            <SelectTrigger className="w-72">
              <SelectValue placeholder="Chọn học kỳ" />
            </SelectTrigger>
            <SelectContent>
              {danhSachHocKy.map((hk) => (
                <SelectItem key={hk.hoc_ky} value={hk.hoc_ky.toString()}>
                  {hk.ten_hoc_ky}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </div>

      {/* ── Danh sách môn học ── */}
      {selectedHocKy && (
        <div>
          <h2 className="text-sm font-semibold text-gray-600 mb-2 px-1">
            Danh sách môn học
            {danhSachNhomTo.length > 0 && (
              <span className="ml-2 text-gray-400 font-normal">
                ({danhSachNhomTo.length} môn)
              </span>
            )}
          </h2>

          {isLoadingNhomTo ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-6 h-6 animate-spin text-gray-400" />
            </div>
          ) : danhSachNhomTo.length === 0 ? (
            <div className="text-center py-12 text-gray-400 text-sm">
              Không có môn học trong học kỳ này.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2">
              {danhSachNhomTo.map((nhomTo) => (
                <Card
                  key={nhomTo.id_to_hoc}
                  onClick={() => handleSelectNhomTo(nhomTo)}
                  className={[
                    "cursor-pointer transition-all border-2 hover:shadow-md hover:-translate-y-0.5",
                    selectedNhomTo?.id_to_hoc === nhomTo.id_to_hoc
                      ? "border-indigo-500 bg-indigo-50"
                      : "border-transparent hover:border-indigo-200",
                  ].join(" ")}
                >
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-900 text-sm leading-tight truncate">
                          {nhomTo.ten_mon}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {nhomTo.nhom_to} · {nhomTo.ten_lop}
                        </p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-300 shrink-0 mt-0.5" />
                    </div>

                    <div className="space-y-1.5 mt-3">
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <Clock className="w-3.5 h-3.5 text-gray-400" />
                        <span>
                          {THU_MAP[nhomTo.thu] ?? `Thứ ${nhomTo.thu}`} · {nhomTo.tu_gio} – {nhomTo.den_gio}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <MapPin className="w-3.5 h-3.5 text-gray-400" />
                        <span>{nhomTo.phong || "—"}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <CalendarDays className="w-3.5 h-3.5 text-gray-400" />
                        <span>{nhomTo.ngay_bat_dau} → {nhomTo.ngay_ket_thuc}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <Users className="w-3.5 h-3.5 text-gray-400" />
                        <span>{nhomTo.sl_dk} sinh viên</span>
                        {nhomTo.so_tc && nhomTo.so_tc !== "0" && (
                          <Badge variant="outline" className="text-[10px] h-4 px-1 ml-auto">
                            {nhomTo.so_tc} TC
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── Chi tiết môn học được chọn ── */}
      {selectedNhomTo && (
        <div className="bg-white border rounded-xl shadow-sm">
          {/* Header */}
          <div className="px-5 py-4 border-b flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-indigo-500" />
            <div>
              <p className="font-semibold text-gray-900">{selectedNhomTo.ten_mon}</p>
              <p className="text-xs text-gray-500">
                {selectedNhomTo.nhom_to} · {selectedNhomTo.ten_lop} ·{" "}
                {THU_MAP[selectedNhomTo.thu]} {selectedNhomTo.tu_gio}–{selectedNhomTo.den_gio} ·{" "}
                {selectedNhomTo.phong}
              </p>
            </div>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="students" className="p-3">
            <TabsList className="bg-[var(--color-secondary)] text-white text-xs md:text-sm flex flex-wrap gap-1 h-auto p-1">
              <TabsTrigger value="students" className="whitespace-nowrap px-3 py-1.5">
                Học sinh
              </TabsTrigger>
              <TabsTrigger value="assignments" className="whitespace-nowrap px-3 py-1.5">
                Bài tập
              </TabsTrigger>
              <TabsTrigger value="quiz" className="whitespace-nowrap px-3 py-1.5">
                Kiểm tra
              </TabsTrigger>
              <TabsTrigger value="grades" className="whitespace-nowrap px-3 py-1.5">
                Điểm
              </TabsTrigger>
              <TabsTrigger value="documents" className="whitespace-nowrap px-3 py-1.5">
                Tài liệu
              </TabsTrigger>
              <TabsTrigger value="dashboard" className="whitespace-nowrap px-3 py-1.5">
                Thống kê
              </TabsTrigger>
            </TabsList>

            {/* Tab: Học sinh */}
            <TabsContent value="students" className="mt-3">
              {isLoadingSinhVien ? (
                <div className="flex justify-center py-10">
                  <Loader2 className="w-5 h-5 animate-spin text-gray-400" />
                </div>
              ) : danhSachSinhVien.length === 0 ? (
                <p className="text-center text-sm text-gray-400 py-10">
                  Không có sinh viên.
                </p>
              ) : (
                <div className="overflow-x-auto rounded-lg border">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 text-gray-600">
                      <tr>
                        <th className="px-4 py-3 text-left font-medium">#</th>
                        <th className="px-4 py-3 text-left font-medium">Mã SV</th>
                        <th className="px-4 py-3 text-left font-medium">Họ tên</th>
                        <th className="px-4 py-3 text-left font-medium hidden md:table-cell">Ngày sinh</th>
                        <th className="px-4 py-3 text-left font-medium hidden lg:table-cell">Lớp</th>
                        <th className="px-4 py-3 text-left font-medium hidden lg:table-cell">Email</th>
                        <th className="px-4 py-3 text-left font-medium hidden md:table-cell">SĐT</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {danhSachSinhVien.map((sv, idx) => (
                        <tr key={sv.id_sinh_vien} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-2.5 text-gray-400">{idx + 1}</td>
                          <td className="px-4 py-2.5 font-medium text-indigo-600">{sv.ma_sinh_vien}</td>
                          <td className="px-4 py-2.5 text-gray-900">{sv.ho_lot} {sv.ten}</td>
                          <td className="px-4 py-2.5 text-gray-600 hidden md:table-cell">{sv.ngay_sinh}</td>
                          <td className="px-4 py-2.5 text-gray-600 hidden lg:table-cell">{sv.ten_lop}</td>
                          <td className="px-4 py-2.5 text-gray-600 hidden lg:table-cell text-xs">{sv.e_mail}</td>
                          <td className="px-4 py-2.5 text-gray-600 hidden md:table-cell">{sv.dien_thoai || "—"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </TabsContent>

            <TabsContent value="assignments">
              <Assignment subjectId={selectedNhomTo.id_to_hoc} classId={selectedNhomTo.id_to_hoc} />
            </TabsContent>
            <TabsContent value="quiz">
              <Quiz subjectId={selectedNhomTo.id_to_hoc} />
            </TabsContent>
            <TabsContent value="grades">
              <StudentGrade subjectId={selectedNhomTo.id_to_hoc} />
            </TabsContent>
            <TabsContent value="documents">
              <Document subjectId1={selectedNhomTo.id_to_hoc} />
            </TabsContent>
            <TabsContent value="dashboard">
              <DashboardClass classId={selectedNhomTo.id_to_hoc} />
            </TabsContent>
          </Tabs>
        </div>
      )}
    </div>
  );
};

export default TeacherClasses;
