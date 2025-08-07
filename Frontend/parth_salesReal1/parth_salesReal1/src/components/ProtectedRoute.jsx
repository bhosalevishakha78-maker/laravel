const ProtectedRoute = ({ children, isAdmin = false }) => {
  const user = JSON.parse(localStorage.getItem('user')) || null;
  
  if (!user) {
    // Redirect to login if no user
    return <Navigate to="/admin/login" replace />;
  }
  
  if (isAdmin && !user.isAdmin) {
    // Redirect to home if not admin
    return <Navigate to="/" replace />;
  }
  
  return children;
};