import { useEffect, useState } from 'react';
import { Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { adminApi } from '../api/client.js';
import AdminHeader from './AdminHeader.jsx';

// Guards /admin/*: no session → login page (T-14). Otherwise shows the admin header + the page.
export default function AdminRoute() {
  const [me, setMe] = useState(undefined); // undefined = checking, null = not logged in
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    adminApi.me().then(setMe, () => setMe(null));
  }, [pathname]);

  if (me === undefined) return null;
  if (me === null) return <Navigate to="/admin/login" replace />;

  const logout = async () => {
    await adminApi.logout().catch(() => {});
    navigate('/admin/login', { replace: true });
  };

  return (
    <>
      <AdminHeader me={me} onLogout={logout} />
      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto max-w-5xl px-4 sm:px-10">
          <Outlet context={{ me }} />
        </div>
      </div>
    </>
  );
}
