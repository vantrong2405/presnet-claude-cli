import { routes } from './routes';
import { PresentationPage } from './pages/Presentation/PresentationPage';

// Simple routing - render the first matching route
function App() {
  const currentPath = window.location.pathname;

  const matchedRoute = routes.find((route) => route.path === currentPath);

  if (matchedRoute) {
    return <matchedRoute.component />;
  }

  // Default to presentation page
  return <PresentationPage />;
}

export default App;
