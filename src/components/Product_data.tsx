import React, { Component } from "react";
import ListCard from "./ListCard";
import PurchasedProduct from "./purchsedProduct";

interface Product {
  nameProduct: string;
  price: number;
  url: string;
  quantity: number;
}

interface StateTypes {
  products: Product[];
  purchasedProduct: Product[];
  isOpen: boolean;
}

export default class Product_data extends Component<object, StateTypes> {
  constructor(props: object) {
    super(props);

    this.state = {
      products: [],
      purchasedProduct: [],
      isOpen: false,
    };
  }
  render() {
    const products: Product[] = [
      {
        nameProduct: "iPhone 16 Pro",
        price: 35000000,
        url: "https://cdn.tgdd.vn/Products/Images/42/301603/Slider/realme-c55-thumb-yt-1020x570.jpg",
        quantity: 3,
      },
      {
        nameProduct: "Samsung Galaxy S25",
        price: 25000000,
        url: "https://cdn2.fptshop.com.vn/unsafe/Uploads/images/tin-tuc/177130/Originals/dien-thoai-dep-9(1).jpg",
        quantity: 3,
      },
      {
        nameProduct: "Xiaomi 14 Ultra",
        price: 18000000,
        url: "https://www.uplevo.com/blog/wp-content/uploads/2019/09/dien-thoai-chup-anh-san-pham.jpg",
        quantity: 2,
      },
      {
        nameProduct: "Xiaomi 14 Ultra",
        price: 18000000,
        url: "https://cdn.tgdd.vn/Products/Images/42/301603/realme-c55-090323-114549.jpg",
        quantity: 3,
      },
      {
        nameProduct: "Xiaomi 14 Ultra",
        price: 18000000,
        url: "https://cdn11.dienmaycholon.vn/filewebdmclnew/public/userupload/files/news/di-dong/dien-thoai-iphone-14-pro-max-co-ve-ngoai-dep-mat-va-tinh-xao.jpg",
        quantity: 5,
      },
      {
        nameProduct: "Xiaomi 14 Ultra",
        price: 18000000,
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTo-t8X08BxgmmozLuwPYbaROKmbAWV8pxvEAjW2L4IbGRJdfOQbzLzpfgd7ritq0zCYVs&usqp=CAU",
        quantity: 7,
      },
      {
        nameProduct: "Xiaomi 14 Ultra",
        price: 18000000,
        url: "https://s3v2.interdata.vn:9000/s3-586-15343-storage/dienthoaigiakho/wp-content/uploads/2024/05/17110718/mau-dien-thoai-dep-nhat-hien-nay-9-1.jpg",
        quantity: 1,
      },
      {
        nameProduct: "Xiaomi 14 Ultra",
        price: 18000000,
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRL0t1p3pcR88Jx6yHLBFyx7b2Tazu8V-G4xA&s",
        quantity: 2,
      },
    ];

    const handleOpenModalCart = () => {
      this.setState({
        isOpen: !this.state.isOpen,
      });
    };
    const handleAddProduct = (product: Product) => {
      this.setState((prev) => {
        const findProduct = prev.purchasedProduct.find(
          (element) => element.nameProduct === product.nameProduct
        );

        if (findProduct) {
          const updatedPurchased = prev.purchasedProduct.map((element) =>
            element.nameProduct === product.nameProduct
              ? { ...element, quantity: element.quantity + 1 }
              : element
          );

          return {
            ...prev,
            purchasedProduct: updatedPurchased,
          };
        } else {
          if (product.quantity <= 0) {
            alert("Số lượng sản phẩm không đủ");
            return prev;
          }

          return {
            ...prev,
            purchasedProduct: [
              ...prev.purchasedProduct,
              { ...product, quantity: 1 },
            ],
          };
        }
      });
    };

    return (
      <div>
        <header>
          <div className="listLink">
            <a href="">Trang chủ</a>
            <a href="">Danh sách sản phẩm</a>
          </div>
          <div onClick={handleOpenModalCart} className="icon puchasedShop">
            <i className="bi bi-cart3 iconShop"></i>
            <p className="numberProductBuy">
              {this.state.purchasedProduct.length}
            </p>
          </div>
        </header>
        <ListCard
          onAddToCart={handleAddProduct}
          products={products}
          purchasedProduct={this.state.purchasedProduct}
        ></ListCard>
        {this.state.isOpen && (
          <div className="Cart">
            <div className="header-card">
              <h5 className="nameCard">Cart</h5>
              <hr></hr>
            </div>
            <div className="body-card">
              <PurchasedProduct
                purchasedProduct={this.state.purchasedProduct}
              ></PurchasedProduct>
            </div>
            <div className="footer-card">
              <hr />
              <div className="total-money">
                Tổng tiền :
                {this.state.purchasedProduct
                  .reduce(
                    (sum, element) => sum + element.quantity * element.price,
                    0
                  )
                  .toLocaleString("vi-VN")}
                đ
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
}
