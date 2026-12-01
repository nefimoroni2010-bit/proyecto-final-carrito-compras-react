import React from 'react'
import ReactDom from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './index.css'
import { CarritoApp } from './CarritoApp'



ReactDom.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <React.StrictMode>
       <CarritoApp/>
    </React.StrictMode>
  </BrowserRouter>
)
