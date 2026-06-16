import { useEffect } from "react";
import { useTeacherStore } from "@/utility/stores/teacherStores";
import { useAuthStore } from "@/utility/stores/authStore";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  User,
  Mail,
  School,
  Calendar,
  BookOpen,
  Loader2,
  Award,
  GraduationCap,
  SquareChartGantt,
  Phone,
} from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router";

const TeacherProfile = () => {
  const { user } = useAuthStore();
  const { teacher, isLoading, error, getProfileTeacher, clearError } = useTeacherStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.id) {
      getProfileTeacher();
    }
  }, [user?.id, getProfileTeacher]);

  useEffect(() => {
    if (error) {
      toast.error(error.message || "Không thể tải thông tin giáo viên");
      clearError();
    }
  }, [error, clearError]);

  const handleGoToDashboard = () => {
    navigate("/teacher/dashboard/classes");
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-[var(--color-primary-light)]" />
      </div>
    );
  }

  if (!teacher) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-500">
        Không có dữ liệu hồ sơ.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 flex justify-center items-center">
      <div className="w-full max-w-5xl mx-auto px-4">
        {/* Header Card */}
        <Card className="mb-2.5 shadow-lg">
          <CardContent className="p-5 md:p-8">
            <div className="flex flex-col md:flex-row items-center gap-8">
              {/* Avatar */}
              <div className="relative">
                <div className="w-32 h-32 rounded-full border-4 border-white shadow-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-4xl font-bold overflow-hidden">
                  {teacher.avatar ? (
                    <img
                      src={teacher.avatar}
                      alt={teacher.user_id?.full_name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    teacher.user_id?.full_name?.charAt(0).toUpperCase() || "T"
                  )}
                </div>
                <div className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 border-4 border-white rounded-full"></div>
              </div>

              {/* Info */}
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-3xl font-bold text-gray-900 mb-3">
                  {teacher.user_id?.full_name || "Giáo viên"}
                </h1>
                <div className="flex flex-wrap justify-center md:justify-start gap-4 text-gray-600 text-sm mb-4">
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5" />
                    <span>Mã GV: {teacher.teacher_code || "N/A"}</span>
                  </div>
                  {teacher.school_name && (
                    <div className="flex items-center gap-2">
                      <School className="w-5 h-5" />
                      <span>{teacher.school_name}</span>
                    </div>
                  )}
                  {teacher.created_at && (
                    <div className="flex items-center gap-2">
                      <Calendar className="w-5 h-5" />
                      <span>
                        Tham gia{" "}
                        {new Date(teacher.created_at).toLocaleDateString("vi-VN", {
                          month: "long",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  )}
                </div>

                {/* Quick stats — chỉ hiện nếu có dữ liệu */}
                {((teacher.specialization?.length ?? 0) > 0 || (teacher.grade_levels_taught?.length ?? 0) > 0) && (
                  <div className="flex gap-8 justify-center md:justify-start mt-4">
                    {(teacher.specialization?.length ?? 0) > 0 && (
                      <div className="text-center">
                        <p className="text-2xl font-bold text-indigo-600">
                          {teacher.specialization!.length}
                        </p>
                        <p className="text-sm text-gray-500">Môn chuyên</p>
                      </div>
                    )}
                    {(teacher.grade_levels_taught?.length ?? 0) > 0 && (
                      <div className="text-center">
                        <p className="text-2xl font-bold text-purple-600">
                          {teacher.grade_levels_taught!.length}
                        </p>
                        <p className="text-sm text-gray-500">Khối dạy</p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Action */}
              <Button
                size="lg"
                onClick={handleGoToDashboard}
                className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white shadow-lg"
              >
                <SquareChartGantt className="w-5 h-5 mr-2" />
                Quản lý lớp học
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-2.5">
          {/* Left Sidebar */}
          <div className="space-y-2.5">
            {/* Giới thiệu */}
            {teacher.bio && (
              <Card className="p-0">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Giới thiệu
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed break-words whitespace-pre-wrap">
                    {teacher.bio}
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Liên hệ */}
            <Card className="p-0">
              <CardContent className="p-6">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Mail className="w-5 h-5" />
                  Liên hệ
                </h3>
                <div className="space-y-4 text-sm">
                  {teacher.user_id?.email && (
                    <div className="flex items-start gap-3">
                      <Mail className="w-4 h-4 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Email</p>
                        <p className="text-gray-700 font-medium break-all">
                          {teacher.user_id.email}
                        </p>
                      </div>
                    </div>
                  )}
                  {teacher.user_id?.phone && (
                    <div className="flex items-start gap-3">
                      <Phone className="w-4 h-4 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Điện thoại</p>
                        <p className="text-gray-700 font-medium">
                          {teacher.user_id.phone}
                        </p>
                      </div>
                    </div>
                  )}
                  {teacher.code && (
                    <div className="flex items-start gap-3">
                      <Award className="w-4 h-4 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Mã định danh</p>
                        <p className="text-gray-700 font-medium">{teacher.code}</p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Main Area */}
          <div className="lg:col-span-2 space-y-2.5">
            {/* Thông tin giảng dạy — chỉ hiện nếu có */}
            {((teacher.specialization?.length ?? 0) > 0 || (teacher.grade_levels_taught?.length ?? 0) > 0) && (
              <Card className="p-0">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-5 flex items-center gap-2">
                    <BookOpen className="w-5 h-5" />
                    Thông tin giảng dạy
                  </h3>
                  <div className="space-y-6">
                    {(teacher.specialization?.length ?? 0) > 0 && (
                      <div>
                        <p className="text-sm text-gray-500 mb-3">Môn chuyên dạy</p>
                        <div className="flex flex-wrap gap-2">
                          {teacher.specialization!.map((sub) => (
                            <Badge
                              key={sub}
                              className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white"
                            >
                              {sub}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    {(teacher.grade_levels_taught?.length ?? 0) > 0 && (
                      <div>
                        <p className="text-sm text-gray-500 mb-3">Khối lớp giảng dạy</p>
                        <div className="flex flex-wrap gap-2">
                          {teacher.grade_levels_taught!.map((grade) => (
                            <Badge
                              key={grade}
                              variant="outline"
                              className="border-indigo-500 text-indigo-700"
                            >
                              <GraduationCap className="w-3 h-3 mr-1" />
                              Khối {grade}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Hoạt động */}
            <Card className="p-0">
              <CardContent className="p-6">
                <h3 className="font-semibold text-gray-900 mb-5 flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Hoạt động tài khoản
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                  {teacher.created_at && (
                    <div>
                      <p className="text-gray-500 text-xs mb-1">Ngày tham gia</p>
                      <p className="font-medium">
                        {new Date(teacher.created_at).toLocaleDateString("vi-VN")}
                      </p>
                    </div>
                  )}
                  {teacher.updated_at && (
                    <div>
                      <p className="text-gray-500 text-xs mb-1">Cập nhật gần nhất</p>
                      <p className="font-medium">
                        {new Date(teacher.updated_at).toLocaleDateString("vi-VN")}
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherProfile;
