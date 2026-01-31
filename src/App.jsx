import { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Upload from './pages/Upload';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import WorkflowModal from './components/WorkflowModal';

function App() {
  const location = useLocation();
  const [showWorkflow, setShowWorkflow] = useState(false);

  const PageWrapper = ({ children }) => (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );

  return (
    <>
      <div className="min-h-screen bg-slate-50 relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="fixed top-0 left-0 w-[500px] h-[500px] bg-rose-300/20 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-indigo-300/20 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2 pointer-events-none" />

        <Navbar onShowWorkflow={() => setShowWorkflow(true)} />

        <WorkflowModal isOpen={showWorkflow} onClose={() => setShowWorkflow(false)} />

        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageWrapper><Dashboard /></PageWrapper>} />
            <Route path="/login" element={<PageWrapper><Login /></PageWrapper>} />
            <Route path="/cart" element={<PageWrapper><Cart /></PageWrapper>} />
            <Route path="/checkout" element={<PageWrapper><Checkout /></PageWrapper>} />
            <Route path="/upload" element={<PageWrapper><Upload /></PageWrapper>} />
            <Route path="/profile" element={<PageWrapper><Profile /></PageWrapper>} />
          </Routes>
        </AnimatePresence>
      </div>
    </>
  );
}

export default App;
