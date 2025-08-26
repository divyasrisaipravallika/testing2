import React, { useEffect } from 'react';
import About from './components/About';
import Header from './components/header';
import ProjectsSection from './components/projects';
import InternshipsSection from './components/interships';
import CertificatesPage from './components/certificates';
import ContactPage from './components/contact';
import Home from './components/Hero';
function App() {
  

  return (
    <div>
     <Header/>
     <main>
      <Home/>
      <About/>
     <ProjectsSection/>
     <InternshipsSection/>
     <CertificatesPage/>
     <ContactPage/>
     </main>
    </div>
  );
}

export default App;