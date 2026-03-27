import React from 'react';
import DisplayProducts from './displayProducts';

function Home(props) {
  return (
    <DisplayProducts
      products={props.products}
      addQuantity={props.addQuantity}
      subtractQuantity={props.subtractQuantity}
    />
  );
}

export default Home;