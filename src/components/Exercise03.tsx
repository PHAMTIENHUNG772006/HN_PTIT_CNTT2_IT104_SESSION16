import React, { Component } from "react";

export default class Exercise03 extends Component {
  render() {
    const ListButton: string[] = [
      "primary",
      "secondary",
      "success",
      "warning",
      "danger",
      "info",
      "light",
      "dark",
      "link",
    ];

    return <div style={{ display: "flex", gap: "10px", background: "#333", padding: "20px" }}>
        {ListButton.map((element,index) => 
            <button key={index} className={`btn btn-${element}`}>{element}</button>
        )}
    </div>;
  }
}
