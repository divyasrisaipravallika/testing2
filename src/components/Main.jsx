import { motion } from 'framer-motion';

const Navbar = () => {
  const sections = ['Home', 'About', 'Skills', 'Projects', 'Contact'];

  const scrollToSection = (section) => {
    document.getElementById(section.toLowerCase()).scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      style={{
        position: 'fixed',
        top: 0,
        width: '100%',
        background: 'rgba(10, 30, 61, 0.9)',
        padding: '15px 0',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.5)',
        zIndex: 10,
      }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          style={{ color: '#00b4d8', margin: 0 }}
        >
          Divya
        </motion.h2>
        <ul style={{ display: 'flex', listStyle: 'none', gap: '20px', margin: 0, padding: 0 }}>
          {sections.map((section) => (
            <motion.li
              key={section}
              whileHover={{ scale: 1.1, color: '#00b4d8' }}
              onClick={() => scrollToSection(section)}
              style={{ cursor: 'pointer', color: '#fff' }}
            >
              {section}
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.nav>
  );
};

export default Navbar;