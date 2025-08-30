import React from "react";

function UniForm({ data, id, handleNewData, handleUpdate }) {
  //data = 1 objekt
  //id = pro identifikaci

  const handleChange = (e) => {
    let temp = { ...data };

    // const testName = e.target.name
    // const testValue = e.target.value
    //  >>>>>
    const { name, value } = e.target;
    switch (name) {
      case `${id}-brand`: {
        temp.brand = value;
        break;
      }
      case `${id}-model`: {
        temp.model = value;
        break;
      }
      case `${id}-reg`: {
        temp.reg = value;
        break;
      }
      case `${id}-km`: {
        temp.km = parseInt(value) || 0;
        break;
      }
      case `${id}-year`: {
        temp.year = parseInt(value) || 0;
        break;
      }
      default:
        console.log("bad input name");
        break;
    }
    handleNewData(temp, id);
  };

  return (
    <div id={id} className="form-group row g-1">
      <div className="d-flex">
        <input
          type="text"
          name={`${id}-brand`}
          id={`${id}-brand`}
          value={data.brand}
          onChange={handleChange}
        />
        <label htmlFor={`${id}-brand`}>&nbsp;Brand</label>
      </div>

      <div>
        <input
          type="text"
          name={`${id}-model`}
          id={`${id}-model`}
          value={data.model}
          onChange={handleChange}
        />
        <label htmlFor={`${id}-model`}>&nbsp;Model</label>
      </div>

      <div>
        <input
          type="text"
          name={`${id}-reg`}
          id={`${id}-reg`}
          value={data.reg}
          onChange={handleChange}
        />
        <label htmlFor="{`${id}-reg`}">&nbsp;Reg. plate</label>
      </div>

      <div>
        <input
          type="number"
          name={`${id}-km`}
          id={`${id}-km`}
          value={data.km}
          onChange={handleChange}
        />
        <label htmlFor={`${id}-km`}>&nbsp;Driven km</label>
      </div>

      <div>
        <input
          type="number"
          name={`${id}-year`}
          id={`${id}-year`}
          value={data.year}
          onChange={handleChange}
        />
        <label htmlFor={`${id}-year`}>&nbsp;Man. year</label>
      </div>

      <div>
        <button className="btn btn-secondary" onClick={() => handleUpdate(id)}>
          Send
        </button>
      </div>
    </div>
  );
}

export default UniForm;
