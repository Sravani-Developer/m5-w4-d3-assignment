import React, { Component } from 'react';
import { BrowserRouter } from 'react-router-dom';
import NavigationBar from './components/navbar';
import productsData from './components/products';

class App extends Component {

  constructor(props) {
    super(props);

    this.state = {
      products: productsData,
      isSignedIn: false,
      signedInUser: 'Rich West'
    };
  }

  addQuantity = (id) => {
    const updatedProducts = this.state.products.map((product) =>
      product.id === id
        ? { ...product, value: product.value + 1 }
        : product
    );

    this.setState({ products: updatedProducts });
  };

  subtractQuantity = (id) => {
    const updatedProducts = this.state.products.map((product) =>
      product.id === id
        ? { ...product, value: product.value > 0 ? product.value - 1 : 0 }
        : product
    );

    this.setState({ products: updatedProducts });
  };

  getTotalQuantity = () => {
    return this.state.products.reduce(
      (total, product) => total + product.value,
      0
    );
  };

  signIn = (userData = {}) => {
    this.setState({
      isSignedIn: true,
      signedInUser: userData.name || 'Rich West'
    });
  };

  render() {
    return (
      <BrowserRouter>
        <NavigationBar
          products={this.state.products}
          addQuantity={this.addQuantity}
          subtractQuantity={this.subtractQuantity}
          totalQuantity={this.getTotalQuantity()}
          isSignedIn={this.state.isSignedIn}
          signIn={this.signIn}
          signedInUser={this.state.signedInUser}
        />
      </BrowserRouter>
    );
  }
}

export default App;
