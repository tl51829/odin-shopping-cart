import { useState } from 'react'
import { Outlet } from 'react-router';
import NavBar from './components/NavBar/NavBar';
import './App.module.css';

function App() {
  const [itemsInCart, setItemsInCart] = useState({});

  return (
    <>
      <NavBar items={itemsInCart} />
      <Outlet context={[itemsInCart, setItemsInCart]} />
    </>
  )
}

export default App
