import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="container pb-4">
      <div className="glass-card p-4">
        <h3 className="page-title mb-3">User Profile</h3>
        <div className="row g-3">
          <div className="col-md-6">
            <div className="border rounded-3 p-3 bg-white h-100">
              <p className="mb-2">
                <strong>Name:</strong> {user?.name}
              </p>
              <p className="mb-0">
                <strong>Email:</strong> {user?.email}
              </p>
            </div>
          </div>
          <div className="col-md-6">
            <div className="border rounded-3 p-3 bg-white h-100">
              <p className="mb-2">
                <strong>Favorite Cities:</strong>
              </p>
              <p className="mb-0 text-muted">
                {user?.favoriteCities?.length ? user.favoriteCities.join(', ') : 'No favorites saved yet'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
