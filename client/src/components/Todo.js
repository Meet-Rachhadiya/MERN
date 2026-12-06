import React, { useState } from "react";
import Cards from "./Cards";

const Todo = () => {
  const [input, setInput] = useState({ title: "", body: "" });
  const [todoArray, setTodoArray] = useState([]);
  let name, value;
  const handleChange = (e) => {
    name = e.target.name;
    value = e.target.value;
    setInput({ ...input, [name]: value });
  };
  const addTodo = (e) => {
    e.preventDefault();
    setTodoArray([...todoArray, input]);
    setInput({ title: "", body: "" });
  };
  return (
    <>
      <div className="todo mt-4">
        <div className="todo-main container-1 d-flex justify-content-center align-items-center flex-column">
          <div className="d-flex todo-inputs flex-column">
            <input
              type="text"
              className="mt-3"
              name="title"
              value={input.title}
              placeholder="title"
              onChange={handleChange}
            />
            <input
              type="text"
              placeholder="body"
              value={input.body}
              name="body"
              className="mt-4"
              onChange={handleChange}
            />
          </div>
          <button onClick={addTodo}>Add</button>
        </div>
        <div className="todo-body">
          <div className="row">
            {todoArray &&
              todoArray.map((item) => {
                return (
                  <>
                    <div className="col-md-3 mx-5 my-3">
                      <h1>
                        <Cards title={item.title} body={item.body} />
                      </h1>
                    </div>
                  </>
                );
              })}
          </div>
        </div>
      </div>
    </>
  );
};

export default Todo;
