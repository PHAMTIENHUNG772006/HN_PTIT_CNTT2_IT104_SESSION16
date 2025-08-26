import React, { Component } from 'react'

interface StateTypes {
    isLoggedIn: boolean
}

export default class ThemeSwitcher extends Component<object,StateTypes> {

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
        {this.state.isLoggedIn === true ? <div style={{backgroundColor:"#fff",padding:"20px"}}>
            <h2>Chế độ sáng bật</h2>
            <button onClick={handleClick} style={{padding:"12px",borderRadius:"10px",backgroundColor:"#4a89d4"}}>Chuyển theme</button>
        </div>:<div style={{backgroundColor:"black",padding:"20px"}}>
            <h2>Chế độ tối đang bật</h2>
            <button onClick={handleClick} style={{padding:"12px",borderRadius:"10px",backgroundColor:"#4a89d4"}}>Chuyển theme</button>
            </div>}
      </div>
    )
  }
}
