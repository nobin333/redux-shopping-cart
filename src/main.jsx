import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from 'react-router'
import { Provider } from 'react-redux'
import store from './redux/store.js'
import Home from './pages/Home.jsx'
import CartPage from './pages/CartPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route element={<App />}>
            <Route path="/" element={<Home></Home>} />
            <Route path="/products" element={<div>Products page</div>} />
            <Route path="/carts" element={<CartPage/>} />
          </Route>
        </Routes>
      </BrowserRouter>,
    </Provider>
  </StrictMode>,
)

