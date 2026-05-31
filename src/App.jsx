/*import React from "react";

import {
  BrowserRouter,
  Route,
  Routes
} from "react-router-dom";

import AddCourse from "./pages/AddCourse";
import AddGrade from "./pages/AddGrade";
import AdminDashboard from "./pages/AdminDashboard";
import Home from "./pages/Home";
import LoginPage from "./pages/LoginPage";
import UpdateCourse from "./pages/UpdateCourse";
import UpdateGrade from "./pages/UpdateGrade";
import ViewCourses from "./pages/ViewCourses";
import ViewGrades from "./pages/ViewGrades";
function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/user/login"
          element={<LoginPage />}
        />

        <Route
          path="/admin/dashboard"
          element={<AdminDashboard />}
        />
    <Route path="/admin/add-grade" element={<AddGrade />} />
    <Route path="/admin/view-grades" element={<ViewGrades />} />
    <Route
  path="/admin/update-grade/:id"
  element={<UpdateGrade />}
/>

<Route
  path="/admin/add-course"
  element={<AddCourse />}
/>

<Route
  path="/admin/view-courses/:gradeId"
  element={<ViewCourses />}
/>

<Route
  path="/admin/update-course/:id"
  element={<UpdateCourse />}
/>
      </Routes>

    </BrowserRouter>

  );
}

export default App;*/


/*import axios from "axios";
import React from "react";
import {
  BrowserRouter,
  Route,
  Routes
} from "react-router-dom";
import AddCourse from "./pages/AddCourse";
import AddGrade from "./pages/AddGrade";
import AddQuestions from "./pages/AddQuestions";
import AdminDashboard from "./pages/AdminDashboard";
import CompleteProfile from "./pages/CompleteProfile";
import GoogleLoginPage from "./pages/GoogleLoginPage";
import Home from "./pages/Home";
import LoginPage from "./pages/LoginPage";
import PreviousExams from "./pages/PreviousExams";
import ProfileCard from "./pages/ProfileCard";
import ScheduleExam from "./pages/ScheduleExam";
import StudentDashboard from "./pages/StudentDashboard";
import TeacherCourses from "./pages/TeacherCourses";
import TeacherDashboard from "./pages/TeacherDashboard";
import TeacherStudents from "./pages/TeacherStudents";
import UpcomingExams from "./pages/UpcomingExams";
import UpdateCourse from "./pages/UpdateCourse";
import UpdateGrade from "./pages/UpdateGrade";
import ViewCourses from "./pages/ViewCourses";
import ViewGrades from "./pages/ViewGrades";
import ViewQuestions from "./pages/ViewQuestions";
axios.defaults.withCredentials = true;



function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/user/login" element={<LoginPage />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />

        <Route path="/admin/add-grade" element={<AddGrade />} />
        <Route path="/admin/view-grades" element={<ViewGrades />} />
        <Route path="/admin/update-grade/:id" element={<UpdateGrade />} />
        <Route
  path="/admin/add-course"
  element={<AddCourse />}
/>

<Route
  path="/admin/view-courses"
  element={<ViewCourses />}
/>

<Route
  path="/admin/view-courses/:gradeId"
  element={<ViewCourses />}
/>

<Route
  path="/admin/update-course/:id"
  element={<UpdateCourse />}
/>


<Route
  path="/google-login"
  element={<GoogleLoginPage />}
/>

<Route
  path="/teacher/dashboard"
  element={<TeacherDashboard />}
/>

<Route
  path="/student/dashboard"
  element={<StudentDashboard />}
/>
<Route
  path="/complete-profile"
  element={<CompleteProfile />}
/>

<Route path="/profile-card" element={<ProfileCard />} />


<Route
  path="/teacher/courses"
  element={<TeacherCourses />}
/>

<Route
  path="/teacher/students"
  element={<TeacherStudents />}
/>

<Route
  path="/schedule-exam"
  element={<ScheduleExam />}
/>

<Route
  path="/previous-exams"
  element={<PreviousExams />}
/>

<Route
  path="/teacher/upcoming-exams"
  element={<UpcomingExams />}
/>

<Route
  path="/teacher/add-questions/:examId"
  element={<AddQuestions />}
/>
<Route
  path="/teacher/view-questions/:examId"
  element={<ViewQuestions />}
/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;*/

import axios from "axios";
import React from "react";
import {
  BrowserRouter,
  Route,
  Routes
} from "react-router-dom";
import About from "./pages/About";
import AddCourse from "./pages/AddCourse";
import AddGrade from "./pages/AddGrade";
import AddQuestions from "./pages/AddQuestions";
import AdminDashboard from "./pages/AdminDashboard";
import AdminExams from "./pages/AdminExams";
import AdminResultDetails from "./pages/AdminResultDetails";
import AdminResultQuestions from "./pages/AdminResultQuestions";
import AdminResults from "./pages/AdminResults";
import CompleteProfile from "./pages/CompleteProfile";
import Contact from "./pages/Contact";
import GenerateAIQuestions from "./pages/GenerateAIQuestions";
import GoogleLoginPage from "./pages/GoogleLoginPage";
import Home from "./pages/Home";
import Leaderboard from "./pages/Leaderboard";
import LoginPage from "./pages/LoginPage";
import PreviousExams from "./pages/PreviousExams";
import ProfileCard from "./pages/ProfileCard";
import ScheduleExam from "./pages/ScheduleExam";
import StartExam from "./pages/StartExam";
import StudentDashboard from "./pages/StudentDashboard";
import StudentOngoingExams from "./pages/StudentOngoingExams";
import StudentPreviousExams from "./pages/StudentPreviousExams";
import StudentResultDetails from "./pages/StudentResultDetails";
import StudentResultQuestions from "./pages/StudentResultQuestions";
import StudentResults from "./pages/StudentResults";
import StudentUpcomingExams from "./pages/StudentUpcomingExams";
import TeacherCourses from "./pages/TeacherCourses";
import TeacherDashboard from "./pages/TeacherDashboard";
import TeacherExamAnalytics from "./pages/TeacherExamAnalytics";
import TeacherResultDetails from "./pages/TeacherResultDetails";
import TeacherResultQuestions from "./pages/TeacherResultQuestions";
import TeacherResults from "./pages/TeacherResults";
import TeacherStudents from "./pages/TeacherStudents";
import UpcomingExams from "./pages/UpcomingExams";
import UpdateCourse from "./pages/UpdateCourse";
import UpdateGrade from "./pages/UpdateGrade";
import ViewCourses from "./pages/ViewCourses";
import ViewGrades from "./pages/ViewGrades";
import ViewQuestions from "./pages/ViewQuestions";
import ViewStudents from "./pages/ViewStudents";
import ViewTeachers from "./pages/ViewTeachers";
axios.defaults.withCredentials = true;

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* HOME */}

        <Route
          path="/"
          element={<Home />}
        />
<Route path="/about" element={<About />} />

<Route path="/contact" element={<Contact />} />
        {/* LOGIN */}

        <Route
          path="/user/login"
          element={<LoginPage />}
        />

        <Route
          path="/google-login"
          element={<GoogleLoginPage />}
        />

        {/* ADMIN */}

        <Route
          path="/admin/dashboard"
          element={<AdminDashboard />}
        />
        <Route
  path="/admin/results"
  element={<AdminResults />}
/>
        <Route
          path="/admin/add-grade"
          element={<AddGrade />}
        />

        <Route
          path="/admin/view-grades"
          element={<ViewGrades />}
        />

        <Route
          path="/admin/update-grade/:id"
          element={<UpdateGrade />}
        />

        <Route
          path="/admin/add-course"
          element={<AddCourse />}
        />
        <Route
  path="/admin/view-students"
  element={<ViewStudents />}
/>

        <Route
          path="/admin/view-courses"
          element={<ViewCourses />}
        />

        <Route
          path="/admin/view-courses/:gradeId"
          element={<ViewCourses />}
        />

        <Route
          path="/admin/update-course/:id"
          element={<UpdateCourse />}
        />
          <Route
  path="/admin/view-teachers"
  element={<ViewTeachers />}
/>

<Route
  path="/admin/exams"
  element={<AdminExams />}
/>
<Route
  path="/admin/view-questions/:examId"
  element={<ViewQuestions />}
/>
<Route
  path="/admin/result-details/:resultId"
  element={<AdminResultDetails />}
/>

<Route
  path="/admin/result-questions/:examId/:studentId"
  element={<AdminResultQuestions />}
/>
        {/* PROFILE */}

        <Route
          path="/complete-profile"
          element={<CompleteProfile />}
        />

        <Route
          path="/profile-card"
          element={<ProfileCard />}
        />

        {/* TEACHER */}

        <Route
          path="/teacher/dashboard"
          element={<TeacherDashboard />}
        />

        <Route
          path="/teacher/courses"
          element={<TeacherCourses />}
        />

        <Route
          path="/teacher/students"
          element={<TeacherStudents />}
        />
<Route
  path="/teacher/results"
  element={<TeacherResults />}
/>
<Route
  path="/teacher/result-details/:resultId"
  element={<TeacherResultDetails />}
/>
<Route
  path="/teacher/result-questions/:examId/:studentId"
  element={<TeacherResultQuestions />}
/>
        <Route
          path="/schedule-exam"
          element={<ScheduleExam />}
        />

        <Route
          path="/previous-exams"
          element={<PreviousExams />}
        />

        <Route
          path="/teacher/upcoming-exams"
          element={<UpcomingExams />}
        />

        <Route
          path="/teacher/add-questions/:examId"
          element={<AddQuestions />}
        />

<Route
  path="/teacher/exam-analytics/:examId"
  element={<TeacherExamAnalytics />}
/>


<Route
  path="/teacher/ai-questions"
  element={<GenerateAIQuestions />}
/>
        <Route
          path="/teacher/view-questions/:examId"
          element={<ViewQuestions />}
        />

        <Route
          path="/teacher/profile"
          element={<ProfileCard />}
        />

        {/* STUDENT */}

        <Route
          path="/student/dashboard"
          element={<StudentDashboard />}
        />

        <Route
          path="/student/profile"
          element={<ProfileCard />}
        />

<Route
  path="/student/upcoming-exams"
  element={<StudentUpcomingExams />}
/>

<Route
  path="/student/ongoing-exams"
  element={<StudentOngoingExams />}
/>

<Route
  path="/student/previous-exams"
  element={<StudentPreviousExams />}
/>
<Route
  path="/student/start-exam/:examId"
  element={<StartExam />}
/>

<Route
  path="/student/leaderboard/:examId"
  element={<Leaderboard />}
/>


<Route
  path="/student/results"
  element={<StudentResults />}
/>

<Route
  path="/student/result-details/:resultId"
  element={<StudentResultDetails />}
/>






<Route

path="/student/result-questions/:examId"

element={<StudentResultQuestions />}
/>




      </Routes>

    </BrowserRouter>
  );
}

export default App;