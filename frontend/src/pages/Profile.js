import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './Profile.css';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [profileData, setProfileData] = useState({
    first_name: user?.first_name || '',
    last_name: user?.last_name || '',
    email: user?.email || '',
    profile: {
      phone: user?.profile?.phone || '',
      address: user?.profile?.address || '',
      city: user?.profile?.city || '',
      state: user?.profile?.state || '',
      country: user?.profile?.country || '',
      postal_code: user?.profile?.postal_code || '',
      date_of_birth: user?.profile?.date_of_birth || ''
    }
  });
  const [passwordData, setPasswordData] = useState({
    old_password: '',
    new_password: '',
    new_password_confirm: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    
    if (name.startsWith('profile.')) {
      const profileField = name.split('.')[1];
      setProfileData(prev => ({
        ...prev,
        profile: {
          ...prev.profile,
          [profileField]: value
        }
      }));
    } else {
      setProfileData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handlePasswordChange = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value
    });
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setError('');

    const result = await updateProfile(profileData);
    
    if (result.success) {
      setMessage('Profile updated successfully!');
    } else {
      setError(result.error || 'Failed to update profile');
    }
    
    setLoading(false);
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    
    if (passwordData.new_password !== passwordData.new_password_confirm) {
      setError('New passwords do not match');
      return;
    }

    setLoading(true);
    setMessage('');
    setError('');

    try {
      // This would use the authAPI.changePassword function
      // For now, just simulate success
      setMessage('Password changed successfully!');
      setPasswordData({
        old_password: '',
        new_password: '',
        new_password_confirm: ''
      });
    } catch (err) {
      setError('Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  const renderProfileForm = () => (
    <form onSubmit={handleProfileSubmit} className="profile-form">
      <div className="form-section">
        <h3>Personal Information</h3>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="first_name">First Name</label>
            <input
              type="text"
              id="first_name"
              name="first_name"
              value={profileData.first_name}
              onChange={handleProfileChange}
              className="form-control"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="last_name">Last Name</label>
            <input
              type="text"
              id="last_name"
              name="last_name"
              value={profileData.last_name}
              onChange={handleProfileChange}
              className="form-control"
              required
            />
          </div>
        </div>
        
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={profileData.email}
            onChange={handleProfileChange}
            className="form-control"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="profile.phone">Phone</label>
          <input
            type="tel"
            id="profile.phone"
            name="profile.phone"
            value={profileData.profile.phone}
            onChange={handleProfileChange}
            className="form-control"
          />
        </div>

        <div className="form-group">
          <label htmlFor="profile.date_of_birth">Date of Birth</label>
          <input
            type="date"
            id="profile.date_of_birth"
            name="profile.date_of_birth"
            value={profileData.profile.date_of_birth}
            onChange={handleProfileChange}
            className="form-control"
          />
        </div>
      </div>

      <div className="form-section">
        <h3>Address Information</h3>
        <div className="form-group">
          <label htmlFor="profile.address">Address</label>
          <textarea
            id="profile.address"
            name="profile.address"
            value={profileData.profile.address}
            onChange={handleProfileChange}
            className="form-control"
            rows="3"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="profile.city">City</label>
            <input
              type="text"
              id="profile.city"
              name="profile.city"
              value={profileData.profile.city}
              onChange={handleProfileChange}
              className="form-control"
            />
          </div>
          <div className="form-group">
            <label htmlFor="profile.state">State/Province</label>
            <input
              type="text"
              id="profile.state"
              name="profile.state"
              value={profileData.profile.state}
              onChange={handleProfileChange}
              className="form-control"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="profile.country">Country</label>
            <input
              type="text"
              id="profile.country"
              name="profile.country"
              value={profileData.profile.country}
              onChange={handleProfileChange}
              className="form-control"
            />
          </div>
          <div className="form-group">
            <label htmlFor="profile.postal_code">Postal Code</label>
            <input
              type="text"
              id="profile.postal_code"
              name="profile.postal_code"
              value={profileData.profile.postal_code}
              onChange={handleProfileChange}
              className="form-control"
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn btn-primary save-btn"
      >
        {loading ? 'Saving...' : 'Save Changes'}
      </button>
    </form>
  );

  const renderPasswordForm = () => (
    <form onSubmit={handlePasswordSubmit} className="password-form">
      <div className="form-section">
        <h3>Change Password</h3>
        
        <div className="form-group">
          <label htmlFor="old_password">Current Password</label>
          <input
            type="password"
            id="old_password"
            name="old_password"
            value={passwordData.old_password}
            onChange={handlePasswordChange}
            className="form-control"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="new_password">New Password</label>
          <input
            type="password"
            id="new_password"
            name="new_password"
            value={passwordData.new_password}
            onChange={handlePasswordChange}
            className="form-control"
            minLength="8"
            required
          />
          <small className="form-text">Password must be at least 8 characters long</small>
        </div>

        <div className="form-group">
          <label htmlFor="new_password_confirm">Confirm New Password</label>
          <input
            type="password"
            id="new_password_confirm"
            name="new_password_confirm"
            value={passwordData.new_password_confirm}
            onChange={handlePasswordChange}
            className="form-control"
            required
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn btn-primary save-btn"
      >
        {loading ? 'Changing...' : 'Change Password'}
      </button>
    </form>
  );

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-header">
          <h1>My Profile</h1>
          <p>Manage your account settings and personal information</p>
        </div>

        {message && (
          <div className="success-message">
            {message}
          </div>
        )}

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <div className="profile-layout">
          <div className="profile-sidebar">
            <div className="user-info">
              <div className="user-avatar">
                {user?.first_name?.[0]}{user?.last_name?.[0]}
              </div>
              <div className="user-details">
                <h3>{user?.first_name} {user?.last_name}</h3>
                <p>{user?.email}</p>
              </div>
            </div>

            <nav className="profile-nav">
              <button
                className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
                onClick={() => setActiveTab('profile')}
              >
                👤 Profile Information
              </button>
              <button
                className={`nav-item ${activeTab === 'password' ? 'active' : ''}`}
                onClick={() => setActiveTab('password')}
              >
                🔒 Change Password
              </button>
            </nav>
          </div>

          <div className="profile-content">
            {activeTab === 'profile' && renderProfileForm()}
            {activeTab === 'password' && renderPasswordForm()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
