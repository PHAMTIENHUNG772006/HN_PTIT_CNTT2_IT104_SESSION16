import React, { Component } from 'react'

interface Product {
  nameProduct: string;
  price: number;
  url: string;
  quantity:number
}

interface PropTypes {
  products: Product[];
  purchasedProduct: Product[];
  onAddToCart: (product: Product) => void;
}

export default class ListCard extends Component<PropTypes> {
  render() {
    return (
      <div className='listProduct'>
         {this.props.products.map((element, index) => (
            <div className="card" key={index}>
              <img
                className="imageProduct"
                src={element.url}
                alt={element.nameProduct}
              />
              <div className="card-body">
                <div className="nameProduct">{element.nameProduct}</div>
                <div className="price">Giá : {element.price} đ</div>
              </div>
              <div onClick={() => this.props.onAddToCart(element)} className="btn">
                <i className="bi bi-cart3 iconShop"></i>
                <h6>Thêm giỏ hàng</h6>
              </div>
            </div>
          ))}
      </div>
    )
  }
}
