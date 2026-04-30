import { useState } from 'react'
import { BrowserRouter } from 'react-router-dom';
import { Routes } from 'react-router-dom';
import { Route } from 'react-router-dom';
import Home from "./pages/Home";
import Detail from "./pages/Detail";
import Extra from "./pages/Extra";
import About from"./pages/About";
import Layout from './components/Layout';

import './App.css'

function App() {
  const [favoritos, setFavoritos] = useState([]);
  return (
    <>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home favoritos={favoritos} setFavoritos={setFavoritos}/>} />
            <Route path="/detalhe/:id" element={<Detail />} /> 
            <Route path="/extra" element={<Extra favoritos={favoritos}/>} />
            <Route path="/sobre" element={<About />} />         
          </Routes>
        </Layout>
      </BrowserRouter>
    </>
  )
}

export default App;
