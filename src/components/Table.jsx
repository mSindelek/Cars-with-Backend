import React from "react";

function Table({ data, handleChange, handleDelete }) {
  return (
    <table className="table border table-striped text-center">
      <thead className="table-secondary">
        <tr>
          <th>Brand</th>
          <th>Model</th>
          <th>Reg. plate</th>
          <th>Driven km</th>
          <th>Man. year</th>
          <th colSpan="2"></th>
        </tr>
      </thead>
      <tbody>
        {data.map((item) => {
          return (
            <tr key={item.id}>
              <td>{item.brand}</td>
              <td>{item.model}</td>
              <td>{item.reg}</td>
              <td>{item.km}</td>
              <td>{item.year}</td>
              <td colSpan="2" className="d-flex justify-content-evenly">
                <button
                  type="button"
                  className="btn btn-primary w-50 mx-2"
                  onClick={() => handleChange(item.id)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn-danger w-50 mx-2"
                  onClick={() => handleDelete(item.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export default Table;
