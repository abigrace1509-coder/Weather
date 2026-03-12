import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="container">
      <div className="card p-4 shadow-sm">
        <h3>User Profile</h3>
        <p>
          <strong>Name:</strong> {user?.name}
        </p>
        <p>
          <strong>Email:</strong> {user?.email}
        </p>
        <p>
          <strong>Favorite Cities:</strong>{' '}
          {user?.favoriteCities?.length ? user.favoriteCities.join(', ') : 'No favorites saved yet'}
        </p>
      </div>
    </div>
  );
};

export default Profile;
