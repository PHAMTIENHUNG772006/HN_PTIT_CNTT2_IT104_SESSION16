import React, { Component } from 'react'

interface StateTypes {
    count:number
}

export default class ClickCount extends Component<object,StateTypes> {

    constructor(props:object){
        super(props)
        this.state = {
            count: 0
        }
    }
  render() {
    const handleClick = () => {
        this.setState({
            count: this.state.count + 1
        })
    }

    return (
      <div>
        <div>{this.state.count}</div>
        <button onClick={handleClick}>Click me</button>
      </div>
    )
  }
}
