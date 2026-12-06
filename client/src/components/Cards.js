import React from "react";

const Cards = ({ title, body }) => {
  return (
    <>
      <div className="p-4 todo-cards">
        <div>
          <h3>{title}</h3>
          <p style={{ fontSize: "20px", fontWeight: "normal" }}>{body}</p>
          <i className="zmdi zmdi-delete ml-5" style={{cursor: "pointer"}}></i>
          <i className="zmdi zmdi-edit ml-5" style={{cursor: "pointer"}}></i>
        </div>
      </div>
    </>
  );
};

export default Cards;
