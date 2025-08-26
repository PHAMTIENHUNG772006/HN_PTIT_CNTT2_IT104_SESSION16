import React, { Component } from 'react'

interface Product {
  nameProduct: string;
  price: number;
  url: string;
  quantity:number
}

interface PropTypes {
  purchasedProduct: Product[];
}

export default class PurchasedProduct extends Component<PropTypes> {
  render() {
    return (
      <div className='listCart'>
         {this.props.purchasedProduct.map((element, index) => (
            <div className="cart" key={index}>
                <img className="cart-img" src={element.url} alt="nameProduct" />
                <div>{element.nameProduct}</div>
                <div className='changeQuantity'>
                    <button>+</button>
                    <div className='quantityProduct'>{element.quantity}</div>
                    <button>-</button>
                </div>
                <i className="bi bi-trash-fill"></i>
            </div>
          ))}
      </div>
    )
  }
}
