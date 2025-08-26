import React, { Component } from 'react'

interface StateTypes {
    subjects:string[];
}

export default class SubjectList extends Component<object,StateTypes> {
    constructor(props:object){
        super(props)

        this.state = {
            subjects:[
                "Toán","Văn","Anh","Sinh","Sử","Địa"
            ]
        }
    }
  render() {
    
    return (
      <div>
        <h2>Danh sách môn học</h2>
       <div className='listItem'>
         {this.state.subjects.map(element => 
            <div className='item'>{element}</div>
        )}
       </div>
      </div>
    )
  }
}
