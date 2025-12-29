const AccountSettings = () => {
  return (
    <div className="account-section">
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <h1 style={{ fontSize: '24px', marginBottom: '16px' }}>Account Settings</h1>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
        <img 
          src="it-girl.jpg"
          alt="Profile" 
          className="profile-img"
        />
        <div style={{ marginLeft: '16px', flex: 1 }}>
          <div className="profile-name">Mary Doe</div>
          <div className="profile-info">

            Welcome to Pop x we are glad that  your heare!
            nice to meet to you 






          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountSettings;
