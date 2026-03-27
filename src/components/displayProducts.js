import { useState } from 'react';
import { Modal } from 'react-bootstrap';

function DisplayProducts(props) {
  const [show, setShow] = useState(false);
  const [activeProduct, setActiveProduct] = useState(null);
  const [sortOption, setSortOption] = useState('normal');

  const handleClose = () => setShow(false);

  const handleShow = (product) => {
    setActiveProduct(product);
    setShow(true);
  };

  const handleSortChange = (e) => {
    setSortOption(e.target.value);
  };

  const getSortedProducts = () => {
    const productsCopy = [...props.products];
    if (sortOption === 'lowest') {
      return productsCopy.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'highest') {
      return productsCopy.sort((a, b) => b.price - a.price);
    } else {
      return productsCopy.sort((a, b) => a.id - b.id);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="sort-bar">
        <label>Sort Price By: </label>
        <select value={sortOption} onChange={handleSortChange}>
          <option value="normal">Normal</option>
          <option value="lowest">Lowest</option>
          <option value="highest">Highest</option>
        </select>
      </div>

      <div className="product-list">
        {getSortedProducts().map((product) => (
          <div className="product-row" key={product.id}>
            <h4 className="product-title">
              {product.desc} <span className="product-price">${product.price}</span>
            </h4>

            <div className="product-content">
              <img
                src={product.img}
                alt={product.desc}
                className="product-thumb"
                onClick={() => handleShow(product)}
              />

              <div className="button-group">
                <button
                  className="icon-btn"
                  onClick={() => props.addQuantity(product.id)}
                >
                  <i className="fa-solid fa-circle-plus"></i>
                </button>

                <button
                  className="icon-btn"
                  onClick={() => props.subtractQuantity(product.id)}
                >
                  <i className="fa-solid fa-circle-minus"></i>
                </button>
              </div>

              <div className="quantity-box">
                <span className="quantity-label">Quantity</span>
                <input
                  type="text"
                  value={product.value}
                  readOnly
                  className="quantity-input"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>{activeProduct ? activeProduct.desc : ''}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {activeProduct && (
            <div className="modal-content-box">
              <img
                src={activeProduct.img}
                alt={activeProduct.desc}
                className="modal-product-image"
              />
              <p className="ratings-text">Ratings: {activeProduct.ratings}/5</p>
            </div>
          )}
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default DisplayProducts;
