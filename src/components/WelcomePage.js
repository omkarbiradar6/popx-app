import { useNavigate } from 'react-router-dom';

const WelcomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="page">
      <h1>Welcome to PopX</h1>
      <p className="subtitle">Lorem ipsum dolor sit amet consectetur.</p>
      
      <button 
        className="btn-primary" 
        onClick={() => navigate('/register')}
      >
        Create Account
      </button>
      
      <button 
        className="btn-secondary" 
        onClick={() => navigate('/login')}
      >
        Already Login
      </button>
    </div>
  );
};

export default WelcomePage;
