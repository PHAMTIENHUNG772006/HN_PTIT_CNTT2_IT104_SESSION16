import React, { Component } from 'react'

interface StateTypes {
    isLoggedIn: boolean
}

export default class LoginStatus extends Component<object,StateTypes> {

    constructor(props:object){
        super(props);
        this.state = {
            isLoggedIn: true
        }
    }
  render() {
    const handleClick = () => {
        this.setState({
            isLoggedIn: !this.state.isLoggedIn
        })
    }
    return (
      <div>
        {this.state.isLoggedIn === true ? <div>
            <h2>Xin chào user!</h2>
            <button onClick={handleClick} style={{padding:"12px",borderRadius:"10px",backgroundColor:"#4a89d4"}}>Đăng nhập</button>
        </div>:<div>
            <h2>Vui lòng đăng nhập để tiếp tục.</h2>
            <button onClick={handleClick} style={{padding:"12px",borderRadius:"10px",backgroundColor:"#4a89d4"}}>Đăng xuất</button>
            </div>}
      </div>
    )
  }
}
