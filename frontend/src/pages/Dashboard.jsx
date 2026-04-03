import { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { User, Mail, ShieldCheck, Clock, Trash2, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Dashboard = () => {
  const { user, deleteAccount } = useContext(AuthContext);
  const [timeLeft, setTimeLeft] = useState('');
  const [isExpired, setIsExpired] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (user?.expiresAt) {
      const calculateTimeLeft = () => {
        const diff = new Date(user.expiresAt) - new Date();
        if (diff <= 0) {
          setIsExpired(true);
          setTimeLeft('Expired');
          return;
        }
        
        setIsExpired(false);
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        setTimeLeft(`${days} days, ${hours} hours left`);
      };

      calculateTimeLeft();
      const timer = setInterval(calculateTimeLeft, 60000); 
      return () => clearInterval(timer);
    } else {
       setTimeLeft('No Expiry Set');
    }
  }, [user]);

  const handleDelete = async () => {
    if (window.confirm("Are you absolutely sure you want to completely delete your account? This will erase all your mapped data permanently.")) {
      setIsDeleting(true);
      await deleteAccount();
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 24 } }
  };

  return (
    <div className="app-container">
      <motion.div 
        className="glass-panel" 
        style={{ padding: '3.5rem', marginTop: '2rem' }}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <AnimatePresence>
          {isExpired && (
             <motion.div 
               initial={{ opacity: 0, height: 0 }}
               animate={{ opacity: 1, height: 'auto' }}
               style={{ 
                 background: 'rgba(239, 68, 68, 0.15)', 
                 border: '1px solid rgba(239, 68, 68, 0.4)', 
                 padding: '1.5rem', 
                 borderRadius: '16px', 
                 marginBottom: '2rem',
                 display: 'flex',
                 alignItems: 'center',
                 gap: '1rem',
                 color: '#ef4444'
               }}
             >
                <AlertTriangle size={32} />
                <div>
                   <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>Account Form Expired!</h3>
                   <p style={{ color: 'var(--text-secondary)' }}>Your 7-day registration period has concluded. You can still view your data below, but no further actions can be taken. You may delete your account permanently using the button at the bottom.</p>
                </div>
             </motion.div>
          )}
        </AnimatePresence>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.2 }}
            style={{ 
              width: '80px', 
              height: '80px', 
              borderRadius: '24px', 
              background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2.5rem',
              fontWeight: '800',
              boxShadow: '0 10px 25px rgba(99, 102, 241, 0.4)'
            }}
          >
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </motion.div>
          <div>
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              style={{ fontSize: '2.5rem', marginBottom: '0.25rem', fontWeight: 700 }}
            >
              Overview, <span style={{ color: 'var(--primary-hover)' }}>{user?.name || 'User'}</span>!
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}
            >
              Review your stored registration details.
            </motion.p>
          </div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '3rem' }}
        >
          
          <motion.div variants={itemVariants} className="glass-panel stat-card" style={{ padding: '2rem', backgroundColor: 'rgba(20, 25, 45, 0.6)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', color: 'var(--primary-hover)' }}>
              <div style={{ padding: '0.75rem', backgroundColor: 'rgba(99, 102, 241, 0.1)', borderRadius: '12px' }}>
                <User size={28} />
              </div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', fontWeight: 600 }}>Profile Details</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <span className="label">Full Name</span>
                <p style={{ fontSize: '1.1rem' }}>{user?.name}</p>
              </div>
              <div>
                <span className="label">User ID</span>
                <p style={{ fontFamily: 'monospace', color: 'var(--text-secondary)', fontSize: '0.9rem', backgroundColor: 'rgba(0,0,0,0.2)', padding: '0.5rem', borderRadius: '6px', wordBreak: 'break-all' }}>{user?._id}</p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="glass-panel stat-card" style={{ padding: '2rem', backgroundColor: 'rgba(20, 25, 45, 0.6)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', color: '#10b981' }}>
              <div style={{ padding: '0.75rem', backgroundColor: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px' }}>
                <Mail size={28} />
              </div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', fontWeight: 600 }}>Contact Email</h3>
            </div>
            <div>
              <span className="label">Email Address</span>
              <p style={{ fontSize: '1.1rem', wordBreak: 'break-all' }}>{user?.email}</p>
            </div>
          </motion.div>
          
          <motion.div variants={itemVariants} className="glass-panel stat-card" style={{ padding: '2rem', backgroundColor: 'rgba(20, 25, 45, 0.6)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', color: isExpired ? '#ef4444' : '#f59e0b' }}>
              <div style={{ padding: '0.75rem', backgroundColor: isExpired ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)', borderRadius: '12px' }}>
                <Clock size={28} />
              </div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', fontWeight: 600 }}>Expiration Status</h3>
            </div>
            <div>
              <span className="label">Time Remaining</span>
              <p style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.1rem', color: isExpired ? '#ef4444' : '#f8fafc' }}>
                <span style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  width: '12px', 
                  height: '12px', 
                  borderRadius: '50%', 
                  backgroundColor: isExpired ? '#ef4444' : '#f59e0b',
                  boxShadow: `0 0 10px ${isExpired ? '#ef4444' : '#f59e0b'}`
                }}></span>
                {timeLeft}
              </p>
            </div>
          </motion.div>

        </motion.div>

        {/* Delete Data Section */}
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.8 }}
           style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}
        >
           <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
             <div>
                <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', fontWeight: 600, marginBottom: '0.5rem' }}>Data Management</h3>
                <p style={{ color: 'var(--text-secondary)' }}>You can completely erase your data from our database manually.</p>
             </div>
             
             <button 
                onClick={handleDelete}
                className="btn"
                disabled={isDeleting}
                style={{
                  alignSelf: 'flex-start',
                  backgroundColor: 'rgba(239, 68, 68, 0.15)',
                  color: '#ef4444',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '1rem 2rem',
                  fontWeight: 600
                }}
             >
                <Trash2 size={20} />
                {isDeleting ? 'Deleting...' : 'Delete Completely'}
             </button>
           </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
