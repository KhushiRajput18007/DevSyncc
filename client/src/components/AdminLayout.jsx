import AdminSidebar from '../components/AdminSidebar';

const AdminLayout = ({ children }) => {
  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <AdminSidebar />
      <div className="flex-1">
        {children}
      </div>
    </div>
  );
};

export default AdminLayout;
