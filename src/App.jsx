import React from 'react';
import NavBar from './components/NavBar/NavBar.jsx';
import ItemListContainer from './components/ItemListContainer/ItemListContainer.jsx';

function App() {
  return (
    <>
      <NavBar />
      <main>
        <ItemListContainer greeting="Bienvenidos a Arnaez Store, tu tienda online de indumentaria urbana" />
      </main>
    </>
  );
}

export default App;
