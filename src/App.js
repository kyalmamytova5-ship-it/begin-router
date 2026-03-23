import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import './App.css';
// import BMW from './components/BMW';
// import Lexus from './components/Lexus';
// import Jaguar from './components/Jaguar';
// import Audi from './components/Audi';


const BMW =lazy(() => import ('./components/BMW'))
const Audi =lazy(() => import ('./components/Audi'))
const Jaguar =lazy(() => import ('./components/Jaguar'))
const Lexus =lazy(() => import ('./components/Lexus'))
const Welcome =lazy(() => import ('./components/Welcome'))
const Page1 =lazy(() => import ('./components/Page1'))
const Page2 =lazy(() => import ('./components/Page2'))




function App() {
  return (
    <BrowserRouter>
    <div className="App">
     <Routes>
      <Route path='/bmw' element={<BMW/>}/>
      <Route path='/lexus' element={<Lexus/>}/>
      <Route path='/audi' element={<Audi/>}/>
      <Route path='/jaguar' element={<Jaguar/>}/>
      <Route path='/welcome' element={<Welcome/>}/>
     </Routes>

     <ul style={{listStyle:'none'}}>
      <li><Link to ='/bmw'>page BMW</Link></li>
      <li><Link to ='/lexus'>page Lexus</Link></li>
      <li><Link to ='/audi'>page Audi</Link></li>
      <li><Link to ='/jaguar'>page Jaguar</Link></li>
      <li><Link to ='/welcome'>Welcome</Link></li>
     </ul>


    </div>
    </BrowserRouter>
  );
}

export default App;
