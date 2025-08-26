import React, { Component, type ChangeEvent } from "react";
interface StateTypes {
    name: string;
    email:string;
    age:number;
    error:string;
    isDone:boolean
}


export default class UserForm extends Component<object,StateTypes> {
    constructor(props:object){
        super(props)
        this.state = {
             name: "",
             email:"",
             age:0,
             error:"",
             isDone:false
        }
    }
  render() {

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
       const {name,email,age} = this.state
        if (!email.includes("@") || !email) {
            this.setState({
                error: "Email không hợp lệ"
            })
        }

         if (!name) {
            this.setState({
                error: "Tên không được để trống"
            })
        }

         if (age < 0 ) {
            this.setState({
                error: "Tuổi không được âm"
            })
        }
        this.setState({ 
            error: "",
            isDone: true
         });
    }
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      const {name,value} = e.target;

      this.setState((prev) => ({
        ...prev,
        [name]: name === "age" ? Number(value) : value
      }));
    }
    const handleDeleteAll = () => {
         this.setState({
            name: "",
            email:"",
            age:0,
            error:"",
            isDone: false
        })
    }
    return (
      <div className="form-container">
           <h2>📝 Nhập thông tin người dùng</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" value={this.state.name} name="name" onChange={handleChange} placeholder="Họ tên" required></input>
          <input type="text" value={this.state.email}  name="email" onChange={handleChange} placeholder="Email" required></input>
          <input type="number" value={this.state.age}  name="age" onChange={handleChange} placeholder="Tuổi" required></input>
          <div className="btn-group">
            <button type="submit">Gửi</button>
            <button type="reset" onClick={handleDeleteAll}>Xóa tất cả</button>
          </div>
        </form>
        <div className="error">
            {this.state.error}</div>

            <div>
                {this.state.isDone && 
                <div className="info">
                    <h2>Thông tin đăng nhập</h2>
                    <div>Name: {this.state.name}</div>
                    <div>Email: {this.state.email}</div>
                    <div>Age: {this.state.age}</div>
                </div>
                }
            </div>
      </div>
    );
  }
}
