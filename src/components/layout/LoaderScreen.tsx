import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Lottie } from 'lottie-react';
import loadingAnimation from '../../assets/loading.json';

const LoaderScreen = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (visible) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [visible]);

  useEffect(() => {
    const fallbackTimer = setTimeout(() => {
      setVisible(false);
    }, 3000);

    return () => clearTimeout(fallbackTimer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loader-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#ffffff',
          }}
        >
          <video
            src="/images/Loader.mp4"
            autoPlay
            muted
            playsInline
            onEnded={() => setVisible(false)}
            onError={() => setVisible(false)}
            style={{
              width: 'min(680px, 90vw)',
              height: 'auto',
              objectFit: 'contain',
              borderRadius: '16px',
            }}
          />
          <Lottie
            src={loadingAnimation}
            loop
            autoplay
            style={{ width: '180px', height: '180px', marginTop: '-165px', position: 'relative', zIndex: 2 }}
          />
          <p
            style={{
              marginTop: '0.75rem',
              fontSize: '0.88rem',
              color: '#64748b',
              fontWeight: 500,
              letterSpacing: '0.02em',
              textAlign: 'center',
              position: 'relative',
              zIndex: 2,
            }}
          >
            A Project for <strong style={{ color: '#166534', fontWeight: 700 }}>Incorvia Finance</strong>
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoaderScreen;
