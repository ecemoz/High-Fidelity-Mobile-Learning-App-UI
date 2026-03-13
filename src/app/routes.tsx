import { createBrowserRouter, Navigate } from 'react-router';
import { MobileLayout } from './components/Layout';
import { SplashOnboarding } from './screens/SplashOnboarding';
import { AuthScreen } from './screens/Auth';
import { HomeDashboard } from './screens/Home';
import { TopicsSelection } from './screens/Topics';
import { TopicOverview } from './screens/TopicOverview';
import { LearningEngine } from './screens/LearningEngine';
import { StatsScreen } from './screens/Stats';
import { ProfileScreen } from './screens/Profile';

export const router = createBrowserRouter([
  {
    path: "/",
    Component: SplashOnboarding,
  },
  {
    path: "/auth",
    Component: AuthScreen,
  },
  {
    path: "/app",
    Component: MobileLayout,
    children: [
      { index: true, element: <Navigate to="/app/home" replace /> },
      { path: "home", Component: HomeDashboard },
      { path: "topics", Component: TopicsSelection },
      { path: "progress", Component: StatsScreen },
      { path: "profile", Component: ProfileScreen },
    ],
  },
  {
    path: "/topic/:id",
    Component: TopicOverview,
  },
  {
    path: "/learn/:topicId/:lessonId",
    Component: LearningEngine,
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  }
]);
