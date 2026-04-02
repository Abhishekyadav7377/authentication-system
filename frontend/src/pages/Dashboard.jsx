import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { User, Mail, ShieldCheck } from 'lucide-react';

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="app-container">
      <div className="glass-panel" style={{ padding: '3rem', marginTop: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
          <div style={{ 
            width: '64px', 
            height: '64px', 
            borderRadius: '50%', 
            backgroundColor: 'var(--primary-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2rem',
            fontWeight: 'bold'
          }}>
            {user?.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>Welcome, {user?.name}!</h1>
            <p style={{ color: 'var(--text-secondary)' }}>You have successfully logged in.</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '3rem' }}>
          
          <div className="glass-panel" style={{ padding: '1.5rem', backgroundColor: 'rgba(15, 23, 42, 0.4)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>
              <User size={24} />
              <h3 style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>Profile Details</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div>
                <span className="label" style={{ marginBottom: '0.25rem' }}>Full Name</span>
                <p>{user?.name}</p>
              </div>
              <div>
                <span className="label" style={{ marginBottom: '0.25rem' }}>User ID</span>
                <p style={{ fontFamily: 'monospace', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{user?._id}</p>
              </div>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '1.5rem', backgroundColor: 'rgba(15, 23, 42, 0.4)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', color: '#10b981' }}>
              <Mail size={24} />
              <h3 style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>Account Email</h3>
            </div>
            <div>
              <span className="label" style={{ marginBottom: '0.25rem' }}>Email Address</span>
              <p>{user?.email}</p>
            </div>
          </div>
          
          <div className="glass-panel" style={{ padding: '1.5rem', backgroundColor: 'rgba(15, 23, 42, 0.4)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', color: '#8b5cf6' }}>
              <ShieldCheck size={24} />
              <h3 style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>Security Status</h3>
            </div>
            <div>
              <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981' }}></span>
                Account secured with JWT
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
