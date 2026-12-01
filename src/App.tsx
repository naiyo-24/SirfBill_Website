import { useEffect } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import RoutesConfig from './routes';
import LoaderScreen from './components/layout/LoaderScreen';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
};

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <LoaderScreen />
      <RoutesConfig />
    </BrowserRouter>
  );
}

export default App;
