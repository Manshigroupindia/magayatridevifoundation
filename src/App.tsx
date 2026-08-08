import React from 'react';
import { RouterProvider, useRouter } from './router/Router';
import { AuthProvider } from './context/AuthContext';
import { ContactProvider } from './context/ContactContext';
import { BrandingProvider } from './context/BrandingContext';

import Home from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Events } from './pages/Events';
import { Gallery } from './pages/Gallery';
import { Donate } from './pages/Donate';
import { Contact } from './pages/Contact';
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminDashboard } from './pages/admin/AdminDashboard';

const MainRoutes: React.FC = () => {
  const { pathname } = useRouter();

  if (pathname.startsWith('/admin/login')) {
    return <AdminLogin />;
  }

  if (pathname.startsWith('/admin')) {
    return <AdminDashboard />;
  }

  if (pathname.startsWith('/about')) {
    return <About />;
  }

  if (pathname.startsWith('/services')) {
    return <Services />;
  }

  if (pathname.startsWith('/events')) {
    return <Events />;
  }

  if (pathname.startsWith('/gallery')) {
    return <Gallery />;
  }

  if (pathname.startsWith('/donate')) {
    return <Donate />;
  }

  if (pathname.startsWith('/contact')) {
    return <Contact />;
  }

  return <Home />;
};

export const App: React.FC = () => {
  return (
    <RouterProvider>
      <AuthProvider>
        <ContactProvider>
          <BrandingProvider>
            <MainRoutes />
          </BrandingProvider>
        </ContactProvider>
      </AuthProvider>
    </RouterProvider>
  );
};

export default App;
