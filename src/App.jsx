import React from 'react';
import NavBar from './components/NavBar/NavBar.jsx';
import ItemListContainer from './components/ItemListContainer/ItemListContainer.jsx';

function App() {
  return (
    <>
      <NavBar />
      <main>
        <ItemListContainer greeting="Bienvenidos a Arnaez Padel Shop, tu tienda online de palas, zapatillas y accesorios de padel" />
      </main>
    </>
  );
}

export default App;
