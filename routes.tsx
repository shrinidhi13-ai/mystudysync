import { createBrowserRouter } from "react-router";
import { LandingPage } from "./pages/LandingPage";
import { LoginPage } from "./pages/LoginPage";
import { SignupPage } from "./pages/SignupPage";
import { DashboardLayout } from "./pages/DashboardLayout";
import { DashboardPage } from "./pages/DashboardPage";
import { StudyRoomsPage } from "./pages/StudyRoomsPage";
import { RoomDetailPage } from "./pages/RoomDetailPage";
import { PlannerPage } from "./pages/PlannerPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { LeaderboardPage } from "./pages/LeaderboardPage";
import { StreakPage } from "./pages/StreakPage";
import { ProfilePage } from "./pages/ProfilePage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/signup",
    Component: SignupPage,
  },
  {
    path: "/app",
    Component: DashboardLayout,
    children: [
      { index: true, Component: DashboardPage },
      { path: "rooms", Component: StudyRoomsPage },
      { path: "rooms/:roomId", Component: RoomDetailPage },
      { path: "planner", Component: PlannerPage },
      { path: "projects", Component: ProjectsPage },
      { path: "leaderboard", Component: LeaderboardPage },
      { path: "streak", Component: StreakPage },
      { path: "profile", Component: ProfilePage },
    ],
  },
]);
