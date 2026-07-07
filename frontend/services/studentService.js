const delay = (ms = 120) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchStudentDashboard() {
  await delay();
  const { getStudentCourses, getStudentAssignments, STUDENT_PROFILE } = await import('@/lib/content/student');
  const pendingAssignments = getStudentAssignments().filter((a) => !a.submitted);
  return {
    profile: STUDENT_PROFILE,
    courses: getStudentCourses(),
    pendingAssignments,
  };
}
