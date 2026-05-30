import api from "./api";

export const enrollCourse =
  async (
    courseId: string
  ) => {

    const response =
      await api.post(
        "/enroll",
        {
          courseId,
        }
      );

    return response.data;
};

export const getMyCourses =
  async () => {

    const response =
      await api.get(
        "/my-courses"
      );

    return response.data;
};

export const completeLessonAPI =
  async (
    courseId: string,
    lessonIndex: number
  ) => {

    const response =
      await api.post(
        "/complete-lesson",
        {
          courseId,
          lessonIndex,
        }
      );

    return response.data;
};

export const createCourseAPI =
  async (courseData: any) => {
    const response = await api.post("/courses", courseData);
    return response.data;
};

export const deleteCourseAPI =
  async (courseId: string) => {
    const response = await api.delete(`/courses/${courseId}`);
    return response.data;
};

export const getDashboardStats =
  async () => {
    const response = await api.get("/dashboard-stats");
    return response.data;
};

export const getAllCourses =
  async () => {
    const response = await api.get("/courses");
    return response.data;
};

export const updateCourseAPI =
  async (courseId: string, courseData: any) => {
    // Note: If courseData is FormData (because of image upload), api.put will handle it correctly
    // as long as headers are set correctly by the caller or interceptor.
    const response = await api.put(`/courses/${courseId}`, courseData, {
      headers: courseData instanceof FormData ? { "Content-Type": "multipart/form-data" } : undefined
    });
    return response.data;
};