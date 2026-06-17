import React from 'react';
import { Route, Routes } from 'react-router-dom';
import ItemDetailContainer from './components/ItemDetailContainer/ItemDetailContainer.jsx';
import NavBar from './components/NavBar/NavBar.jsx';
import ItemListContainer from './components/ItemListContainer/ItemListContainer.jsx';
import NotFound from './components/NotFound/NotFound.jsx';

function App() {
  return (
    <>
      <NavBar />
      <main>
        <Routes>
          <Route
            path="/"
            element={<ItemListContainer greeting="Bienvenidos a Arnaez Padel Shop" />}
          />
          <Route
            path="/category/:categoryId"
            element={<ItemListContainer greeting="Productos por categoria" />}
          />
          <Route path="/item/:itemId" element={<ItemDetailContainer />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
