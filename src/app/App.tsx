import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import { ThemeProvider } from "../context/ThemeContext";
import { SiteLayout } from "../components/layout/SiteLayout";

/** Lightweight shell-only fallback while a route chunk loads. */
function RouteFallback() {
  return (
    <div className="page-shell" role="status" aria-live="polite">
      <section className="panel" style={{ padding: "1.25rem 1.5rem" }}>
        <p className="page-kicker">Loading</p>
        <h1 style={{ margin: "0.25rem 0 0", fontSize: "1.25rem" }}>…</h1>
      </section>
    </div>
  );
}

const TrainerPage = lazy(() => import("../pages/TrainerPage"));
const Lessons = lazy(() => import("../pages/Lessons"));
const Homework = lazy(() => import("../pages/Homework"));
const HomeworkLesson = lazy(() => import("../pages/HomeworkLesson"));
const AdminSubmissions = lazy(() => import("../pages/AdminSubmissions"));
const LessonAnalyses = lazy(() => import("../pages/LessonAnalyses"));
const LessonAnalysisPage = lazy(() => import("../pages/LessonAnalysisPage"));
const Lesson15 = lazy(() => import("../pages/Lesson15"));
const Lesson16 = lazy(() => import("../pages/Lesson16"));
const Lesson17 = lazy(() => import("../pages/Lesson17"));
const Lesson18 = lazy(() => import("../pages/Lesson18"));
const Lesson19 = lazy(() => import("../pages/Lesson19"));
const Lesson20 = lazy(() => import("../pages/Lesson20"));
const Lesson21 = lazy(() => import("../pages/Lesson21"));
const Lesson22 = lazy(() => import("../pages/Lesson22"));
const Lesson23 = lazy(() => import("../pages/Lesson23"));
const Lesson24 = lazy(() => import("../pages/Lesson24"));
const Lesson25 = lazy(() => import("../pages/Lesson25"));
const HW25 = lazy(() => import("../pages/HW25"));
const Lesson26 = lazy(() => import("../pages/Lesson26"));
const HW26 = lazy(() => import("../pages/HW26"));
const Lesson27 = lazy(() => import("../pages/Lesson27"));
const HW27 = lazy(() => import("../pages/HW27"));
const Lesson28 = lazy(() => import("../pages/Lesson28"));
const HW28 = lazy(() => import("../pages/HW28"));
const Lesson29 = lazy(() => import("../pages/Lesson29"));
const HW29 = lazy(() => import("../pages/HW29"));
const Lesson30 = lazy(() => import("../pages/Lesson30"));
const HW30 = lazy(() => import("../pages/HW30"));
const Lesson31 = lazy(() => import("../pages/Lesson31"));
const HW31 = lazy(() => import("../pages/HW31"));
const HW32 = lazy(() => import("../pages/HW32"));
const HW33 = lazy(() => import("../pages/HW33"));
const HW34 = lazy(() => import("../pages/HW34"));
const Lesson32 = lazy(() => import("../pages/Lesson32"));
const Lesson33 = lazy(() => import("../pages/Lesson33"));
const Lesson34 = lazy(() => import("../pages/Lesson34"));
const Lesson35 = lazy(() => import("../pages/Lesson35"));
const HW35 = lazy(() => import("../pages/HW35"));
const Lesson36 = lazy(() => import("../pages/Lesson36"));
const HW36 = lazy(() => import("../pages/HW36"));
const Lesson37 = lazy(() => import("../pages/Lesson37"));
const HW37 = lazy(() => import("../pages/HW37"));
const Lesson38 = lazy(() => import("../pages/Lesson38"));
const HW38 = lazy(() => import("../pages/HW38"));
const Lesson39 = lazy(() => import("../pages/Lesson39"));
const HW39 = lazy(() => import("../pages/HW39"));
const Lesson40 = lazy(() => import("../pages/Lesson40"));
const HW40 = lazy(() => import("../pages/HW40"));
const Lesson41 = lazy(() => import("../pages/Lesson41"));
const HW41 = lazy(() => import("../pages/HW41"));
const HW42 = lazy(() => import("../pages/HW42"));
const HW43 = lazy(() => import("../pages/HW43"));
const HW44 = lazy(() => import("../pages/HW44"));
const HW45 = lazy(() => import("../pages/HW45"));
const HW46 = lazy(() => import("../pages/HW46"));
const HW47 = lazy(() => import("../pages/HW47"));
const HW48 = lazy(() => import("../pages/HW48"));
const HW49 = lazy(() => import("../pages/HW49"));
const HW50 = lazy(() => import("../pages/HW50"));
const HW51 = lazy(() => import("../pages/HW51"));
const HW52 = lazy(() => import("../pages/HW52"));
const HW53 = lazy(() => import("../pages/HW53"));
const HW54 = lazy(() => import("../pages/HW54"));
const HW55 = lazy(() => import("../pages/HW55"));
const HW56 = lazy(() => import("../pages/HW56"));
const HW57 = lazy(() => import("../pages/HW57"));
const HW58 = lazy(() => import("../pages/HW58"));
const HW59 = lazy(() => import("../pages/HW59"));
const HW60 = lazy(() => import("../pages/HW60"));
const HW60Study = lazy(() => import("../pages/HW60Study"));
const HW61 = lazy(() => import("../pages/HW61"));
const HW63 = lazy(() => import("../pages/HW63"));
const HW64 = lazy(() => import("../pages/HW64"));
const HW66 = lazy(() => import("../pages/HW66"));
const Lesson42 = lazy(() => import("../pages/Lesson42"));
const Lesson44 = lazy(() => import("../pages/Lesson44"));
const Lesson45 = lazy(() => import("../pages/Lesson45"));
const Lesson46 = lazy(() => import("../pages/Lesson46"));
const Lesson47 = lazy(() => import("../pages/Lesson47"));
const Lesson48 = lazy(() => import("../pages/Lesson48"));
const Lesson49 = lazy(() => import("../pages/Lesson49"));
const Lesson50 = lazy(() => import("../pages/Lesson50"));
const Lesson51 = lazy(() => import("../pages/Lesson51"));
const Lesson52 = lazy(() => import("../pages/Lesson52"));
const Lesson53 = lazy(() => import("../pages/Lesson53"));
const Lesson54 = lazy(() => import("../pages/Lesson54"));
const Lesson55 = lazy(() => import("../pages/Lesson55"));
const Lesson56 = lazy(() => import("../pages/Lesson56"));
const Lesson57 = lazy(() => import("../pages/Lesson57"));
const Lesson58 = lazy(() => import("../pages/Lesson58"));
const Lesson59 = lazy(() => import("../pages/Lesson59"));
const Lesson60 = lazy(() => import("../pages/Lesson60"));
const Lesson61 = lazy(() => import("../pages/Lesson61"));
const Lesson62 = lazy(() => import("../pages/Lesson62"));
const Lesson63 = lazy(() => import("../pages/Lesson63"));
const Lesson64 = lazy(() => import("../pages/Lesson64"));
const Lesson65 = lazy(() => import("../pages/Lesson65"));
const Lesson66 = lazy(() => import("../pages/Lesson66"));
const Lesson67 = lazy(() => import("../pages/Lesson67"));
const LessonPage = lazy(() => import("../features/lessons/LessonPage"));
const A1LevelTest = lazy(() => import("../pages/A1LevelTest"));
const ExtraResources = lazy(() => import("../pages/ExtraResources"));
const ReviewHub = lazy(() => import("../pages/ReviewHub"));
const ReviewMaterialPage = lazy(() => import("../pages/ReviewMaterialPage"));
const VocabPage = lazy(() => import("../pages/VocabPage"));
const LoginPage = lazy(() => import("../pages/LoginPage"));
const SelfStudyReview = lazy(() => import("../pages/SelfStudyReview"));
const NotFound = lazy(() => import("../pages/NotFound"));
const Home = lazy(() => import("../pages/Home"));
const RoadmapPage = lazy(() => import("../pages/RoadmapPage"));
const AboutMePage = lazy(() =>
  import("../components/AboutMePage/AboutMePage").then((m) => ({
    default: m.AboutMePage,
  })),
);

function AppRoutes() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<RoadmapPage />} />
          <Route path="/roadmap" element={<Navigate to="/" replace />} />
          <Route path="/cabinet" element={<Home />} />
          <Route path="/trainer" element={<TrainerPage />} />
          <Route path="/vocab" element={<VocabPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/lessons" element={<Lessons />} />
          <Route path="/lessons/:lessonId" element={<LessonPage />} />
          <Route path="/extra-resources" element={<ExtraResources />} />
          <Route path="/review" element={<ReviewHub />} />
          <Route path="/review/:id" element={<ReviewMaterialPage />} />
          <Route path="/lesson-15" element={<Lesson15 />} />
          <Route path="/lesson-16" element={<Lesson16 />} />
          <Route path="/lesson-17" element={<Lesson17 />} />
          <Route path="/lesson-18" element={<Lesson18 />} />
          <Route path="/lesson-19" element={<Lesson19 />} />
          <Route path="/lesson-20" element={<Lesson20 />} />
          <Route path="/lesson-21" element={<Lesson21 />} />
          <Route path="/lesson-22" element={<Lesson22 />} />
          <Route path="/lesson-23" element={<Lesson23 />} />
          <Route path="/lesson-24" element={<Lesson24 />} />
          <Route path="/lesson-25" element={<Lesson25 />} />
          <Route path="/hw-25" element={<HW25 />} />
          <Route path="/lesson-26" element={<Lesson26 />} />
          <Route path="/hw-26" element={<HW26 />} />
          <Route path="/lesson-27" element={<Lesson27 />} />
          <Route path="/hw-27" element={<HW27 />} />
          <Route path="/lesson-28" element={<Lesson28 />} />
          <Route path="/hw-28" element={<HW28 />} />
          <Route path="/lesson-29" element={<Lesson29 />} />
          <Route path="/hw-29" element={<HW29 />} />
          <Route path="/lesson-30" element={<Lesson30 />} />
          <Route path="/hw-30" element={<HW30 />} />
          <Route path="/lesson-31" element={<Lesson31 />} />
          <Route path="/hw-31" element={<HW31 />} />
          <Route path="/lesson-32" element={<Lesson32 />} />
          <Route path="/hw-32" element={<HW32 />} />
          <Route path="/hw-33" element={<HW33 />} />
          <Route path="/lesson-33" element={<Lesson33 />} />
          <Route path="/lesson-34" element={<Lesson34 />} />
          <Route path="/hw-34" element={<HW34 />} />
          <Route path="/lesson-35" element={<Lesson35 />} />
          <Route path="/hw-35" element={<HW35 />} />
          <Route path="/lesson-36" element={<Lesson36 />} />
          <Route path="/hw-36" element={<HW36 />} />
          <Route path="/lesson-37" element={<Lesson37 />} />
          <Route path="/hw-37" element={<HW37 />} />
          <Route path="/lesson-38" element={<Lesson38 />} />
          <Route path="/hw-38" element={<HW38 />} />
          <Route path="/lesson-39" element={<Lesson39 />} />
          <Route path="/hw-39" element={<HW39 />} />
          <Route path="/lesson-40" element={<Lesson40 />} />
          <Route path="/hw-40" element={<HW40 />} />
          <Route path="/lesson-41" element={<Lesson41 />} />
          <Route path="/hw-41" element={<HW41 />} />
          <Route path="/hw-42" element={<HW42 />} />
          <Route path="/hw-43" element={<HW43 />} />
          <Route path="/hw-44" element={<HW44 />} />
          <Route path="/hw-45" element={<HW45 />} />
          <Route path="/hw-46" element={<HW46 />} />
          <Route path="/hw-47" element={<HW47 />} />
          <Route path="/hw-48" element={<HW48 />} />
          <Route path="/hw-49" element={<HW49 />} />
          <Route path="/hw-50" element={<HW50 />} />
          <Route path="/hw-51" element={<HW51 />} />
          <Route path="/hw-52" element={<HW52 />} />
          <Route path="/hw-53" element={<HW53 />} />
          <Route path="/hw-54" element={<HW54 />} />
          <Route path="/hw-55" element={<HW55 />} />
          <Route path="/hw-56" element={<HW56 />} />
          <Route path="/hw-57" element={<HW57 />} />
          <Route path="/hw-58" element={<HW58 />} />
          <Route path="/hw-59" element={<HW59 />} />
          <Route path="/hw-60" element={<HW60 />} />
          <Route path="/hw-60-study" element={<HW60Study />} />
          <Route path="/hw-61" element={<HW61 />} />
          <Route path="/hw-63" element={<HW63 />} />
          <Route path="/hw-64" element={<HW64 />} />
          <Route path="/hw-66" element={<HW66 />} />
          <Route path="/lesson-42" element={<Lesson42 />} />
          <Route path="/lesson-44" element={<Lesson44 />} />
          <Route path="/lesson-45" element={<Lesson45 />} />
          <Route path="/lesson-46" element={<Lesson46 />} />
          <Route path="/lesson-47" element={<Lesson47 />} />
          <Route path="/lesson-48" element={<Lesson48 />} />
          <Route path="/lesson-49" element={<Lesson49 />} />
          <Route path="/lesson-50" element={<Lesson50 />} />
          <Route path="/lesson-51" element={<Lesson51 />} />
          <Route path="/lesson-52" element={<Lesson52 />} />
          <Route path="/lesson-53" element={<Lesson53 />} />
          <Route path="/lesson-54" element={<Lesson54 />} />
          <Route path="/lesson-55" element={<Lesson55 />} />
          <Route path="/lesson-56" element={<Lesson56 />} />
          <Route path="/lesson-57" element={<Lesson57 />} />
          <Route path="/lesson-58" element={<Lesson58 />} />
          <Route path="/lesson-59" element={<Lesson59 />} />
          <Route path="/lesson-60" element={<Lesson60 />} />
          <Route path="/lesson-61" element={<Lesson61 />} />
          <Route path="/lesson-62" element={<Lesson62 />} />
          <Route path="/lesson-63" element={<Lesson63 />} />
          <Route path="/lesson-64" element={<Lesson64 />} />
          <Route path="/lesson-65" element={<Lesson65 />} />
          <Route path="/lesson-66" element={<Lesson66 />} />
          <Route path="/lesson-67" element={<Lesson67 />} />
          <Route path="/a1-level-test" element={<A1LevelTest />} />
          <Route path="/self-study" element={<SelfStudyReview />} />
          <Route path="/about-me" element={<AboutMePage />} />
          <Route path="/homework" element={<Homework />} />
          <Route path="/homework/:id" element={<HomeworkLesson />} />
          <Route path="/admin/submissions" element={<AdminSubmissions />} />
          <Route path="/admin/analyses" element={<LessonAnalyses />} />
          <Route path="/admin/analyses/:id" element={<LessonAnalysisPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </ThemeProvider>
  );
}
