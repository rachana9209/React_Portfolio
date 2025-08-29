import React from 'react';
import { BrowserRouter,Routes,Route } from 'react-router';
import './App.css';
import Home from './Components/Home';
import About from './Components/About';
import Contact from './Components/Contact';
import Projects from './Components/Projects';
import Navbar from './Components/Navbar';
import Error from './Components/Error';
import Skills from './Components/Skills';
import Education from './Components/Education';


function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/projects' element={<Projects/>}/>
          <Route path='/*' element={<Error/>}/>
          <Route path='/skills' element={<Skills/>}/>
          <Route path='/education' element={<Education/>}/>
          





        </Routes>




      </BrowserRouter>

    </div>
    
    
  );
}

export default App;
