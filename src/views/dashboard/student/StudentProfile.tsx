import { useEffect } from "react";
import { useStudentStore } from "@/utility/stores/studentStore";
import { useAuthStore } from "@/utility/stores/authStore";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  User,
  Mail,
  School,
  Calendar,
  BookOpen,
  Loader2,
  MapPin,
  Briefcase,
  Users,
  Phone,
  GraduationCap,
  Bot,
} from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router";

const StudentProfile = () => {
  const { user } = useAuthStore();
  const { student, isLoading, error, getProfileStudent, clearErrorStuProfile } = useStudentStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.id) {
      getProfileStudent();
    }
  }, [user?.id, getProfileStudent]);

  useEffect(() => {
    if (error) {
      toast.error(error.message || "Không thể tải thông tin học sinh");
      clearErrorStuProfile();
    }
  }, [error, clearErrorStuProfile]);

  const handleGo = () => {
    navigate("/student/dashboard/ai-tutors");
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-[var(--color-primary-light)]" />
      </div>
    );
  }

  if (!student) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-500">
        Không có dữ liệu hồ sơ.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header Card */}
        <Card className="mb-2">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-center gap-6">
              {/* Avatar */}
              <div className="relative">
                <div className="w-24 h-24 rounded-full border-4 border-white shadow-lg bg-gradient-to-br from-[var(--color-primary-light)] to-[var(--color-secondary)] flex items-center justify-center text-white text-3xl font-bold overflow-hidden">
                  {student?.user_id?.avatar || student?.avatar ? (
                    <img
                      src={student?.user_id?.avatar || student?.avatar}
                      alt={student.user_id.full_name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    student?.user_id?.full_name?.charAt(0).toUpperCase() || "S"
                  )}
                </div>
                <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
              </div>

              {/* User Info */}
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                  {student?.user_id?.full_name || "Học sinh"}
                </h1>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 text-gray-600 text-sm">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4" />
                    <span>Mã SV: {student?.student_code || "N/A"}</span>
                  </div>
                  {student?.school_name && (
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{student.school_name}</span>
                    </div>
                  )}
                  {student?.created_at && (
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>
                        Tham gia{" "}
                        {new Date(student.created_at).toLocaleDateString("vi-VN", {
                          month: "long",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Button */}
              <div>
                <Button
                  onClick={handleGo}
                  className="bg-[var(--color-primary-light)] hover:bg-[var(--color-primary-dark)] text-white gap-2"
                >
                  <Bot className="w-4 h-4" />
                  Trợ lý AI
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Profile Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          {/* Left Column */}
          <div className="space-y-2">
            {/* Basic Info */}
            <Card>
              <CardContent className="p-5">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2 text-sm">
                  <User className="w-4 h-4" />
                  Thông tin cơ bản
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3 text-gray-600">
                    <User className="w-4 h-4 text-gray-400" />
                    <span>{student?.user_id?.full_name || "N/A"}</span>
                  </div>
                  {student?.current_class && (
                    <div className="flex items-center gap-3 text-gray-600">
                      <School className="w-4 h-4 text-gray-400" />
                      <span>{student.current_class}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-3 text-gray-600">
                    <Briefcase className="w-4 h-4 text-gray-400" />
                    <span>Mã SV: {student?.student_code || "N/A"}</span>
                  </div>
                  {student?.code && (
                    <div className="flex items-center gap-3 text-gray-600">
                      <Briefcase className="w-4 h-4 text-gray-400" />
                      <span>Mã định danh: {student.code}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <Card>
              <CardContent className="p-5">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4" />
                  Liên hệ
                </h3>
                <div className="space-y-3 text-sm">
                  {student?.user_id?.email && (
                    <div className="flex items-start gap-3">
                      <Mail className="w-4 h-4 text-gray-400 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-xs text-gray-500 mb-1">Email</p>
                        <p className="text-gray-700 break-all">{student.user_id.email}</p>
                      </div>
                    </div>
                  )}
                  {student?.user_id?.phone && (
                    <div className="flex items-start gap-3">
                      <Phone className="w-4 h-4 text-gray-400 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-xs text-gray-500 mb-1">Điện thoại</p>
                        <p className="text-gray-700">{student.user_id.phone}</p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="md:col-span-2 space-y-2 bg-white rounded-2xl border-2 border-gray-200 shadow-sm">
            {/* School Info */}
            <Card className="border-none shadow-none">
              <CardContent className="px-5">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2 text-sm">
                  <School className="w-4 h-4" />
                  Thông tin trường học
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  {student?.school_name && (
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Trường</p>
                        <p className="text-gray-700 font-medium">{student.school_name}</p>
                      </div>
                    </div>
                  )}
                  {student?.grade_level && (
                    <div className="flex items-start gap-3">
                      <Users className="w-4 h-4 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Khối</p>
                        <p className="text-gray-700 font-medium">{student.grade_level}</p>
                      </div>
                    </div>
                  )}
                  {student?.current_class && (
                    <div className="flex items-start gap-3">
                      <School className="w-4 h-4 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Lớp</p>
                        <p className="text-gray-700 font-medium">{student.current_class}</p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Learning Preferences — chỉ hiển thị nếu API trả về */}
            {(student?.learning_style || student?.difficulty_preference) && (
              <Card className="border-none shadow-none">
                <CardContent className="px-5">
                  <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2 text-sm">
                    <BookOpen className="w-4 h-4" />
                    Sở thích học tập
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    {student?.learning_style && (
                      <div className="flex items-start gap-3">
                        <BookOpen className="w-4 h-4 text-gray-400 mt-0.5" />
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Phong cách học</p>
                          <p className="text-gray-700 font-medium capitalize">
                            {student.learning_style}
                          </p>
                        </div>
                      </div>
                    )}
                    {student?.difficulty_preference && (
                      <div className="flex items-start gap-3">
                        <GraduationCap className="w-4 h-4 text-gray-400 mt-0.5" />
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Độ khó ưa thích</p>
                          <p className="text-gray-700 font-medium capitalize">
                            {student.difficulty_preference}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Activity Info */}
            <Card className="border-none shadow-none">
              <CardContent className="px-5">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4" />
                  Hoạt động
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  {student?.created_at && (
                    <div className="flex items-start gap-3">
                      <Calendar className="w-4 h-4 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Tham gia</p>
                        <p className="text-gray-700 font-medium">
                          {new Date(student.created_at).toLocaleDateString("vi-VN")}
                        </p>
                      </div>
                    </div>
                  )}
                  {student?.updated_at && (
                    <div className="flex items-start gap-3">
                      <Calendar className="w-4 h-4 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Cập nhật gần nhất</p>
                        <p className="text-gray-700 font-medium">
                          {new Date(student.updated_at).toLocaleDateString("vi-VN")}
                        </p>
                      </div>
                    </div>
                  )}
                  {student?.last_active && (
                    <div className="flex items-start gap-3">
                      <Calendar className="w-4 h-4 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Hoạt động gần nhất</p>
                        <p className="text-gray-700 font-medium">
                          {new Date(student.last_active).toLocaleDateString("vi-VN")}
                        </p>
                      </div>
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

export default StudentProfile;
