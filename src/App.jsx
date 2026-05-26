import { useState } from 'react'
import { useReducer } from 'react'




function App() {

  const products = [
    { name: 'Mela', price: 0.5 },
    { name: 'Pane', price: 1.2 },
    { name: 'Latte', price: 1.0 },
    { name: 'Pasta', price: 0.7 },
  ];



  //mi imposto uno stato addedProducts
  const [addedProducts, setAddedProducts] = useState([]);

  //var updateProductQuantity
  const updateProductQuantity = (name, quantity) => {
    if (quantity < 1 || isNaN(quantity)) {
      return;
    }
    setAddedProducts(curr =>
      curr.map(p => p.name === name ? { ...p, quantity } : p)
    )
  }

  //faccio var add to cart
  const addToCart = (product) => {
    const exist = addedProducts.find(i => i.name === product.name) //controllo se esiste giò nel carrello
    //se non esiste nel carrello 
    if (!exist) {
      setAddedProducts([
        ...addedProducts,
        { ...product, quantity: 1 }
      ]);
    } else {
      //se esiste già allora aggiorno la quantità
      const updateCart = addedProducts.map((item) => {
        if (item.name === product.name) {
          return { ...item, quantity: item.quantity + 1 };

        } return item;
      });
      setAddedProducts(updateCart)
    }

  }
  const removeFromCart = (pName) => {
    const filteredCart = addedProducts.filter(i => i.name !== pName);
    setAddedProducts(filteredCart);
  }
  const totalCart = addedProducts.reduce((acc, prodotti) => {
    return acc + (prodotti.price * prodotti.quantity)
  }, 0);
  console.log(totalCart)
  return (
    <>
      <h2>Lista prodotti</h2>
      <ul>

        {products.map((product, index) => {
          return (


            <li key={index}>
              {product.name} - {product.price}€
              <button className='addToCart' onClick={() => addToCart(product)}>Aggiungi al Carrello</button>

            </li>

          );
        })}
      </ul>
      {/* Sotto alla lista dei prodotti, mostra una lista dei prodotti nel carrello se addedProducts contiene almeno un elemento. */}
      {addedProducts.length > 0 && (
        <div>
          <h2>Il tuo carrello</h2>
          <ul>
            {addedProducts.map((i, index) => {
              return (
                <li key={index}>
                  <input type="number" value={i.quantity} onChange={
                    e => updateProductQuantity(i.name, parseInt(e.target.value))
                  } />
                  <span> {i.name} {i.price.toFixed(2) }€</span>
                  <button className='removeFromCart' onClick={() => removeFromCart(i.name)}>Rimuovi dal carrello</button>
                </li>

              );
            })}
          </ul>
          <h3>Il totale è : {totalCart.toFixed(2)} €</h3>
        </div>
      )}
    </>
  );
}

export default App
