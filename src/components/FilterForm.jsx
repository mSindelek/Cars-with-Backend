import React, { useState, useEffect } from "react";

function FilterForm({ data, handleFilterData }) {
  const [brands, setBrands] = useState([]);
  const [selBrands, setSelBrands] = useState([]);
  const [selRegistration, setSelRegistration] = useState("");
  const [criteria, setCriteria] = useState("brand");

  useEffect(() => {
    setBrands(Array.from(new Set(data.map((item) => item.brand))));
  }, [data]);

  // pole => set (bez duplicit) => nove pole

  const handleChange = (e) => {
    const name = e.target.name;
    switch (name) {
      default:
        break;
      case "brand-filter": {
        const selOptions = e.target.selectedOptions;
        const tmp = Array.from(selOptions).map((option) => option.value);
        setSelBrands(tmp);
        break;
      }
      case "reg-filter": {
        setSelRegistration(e.target.value);
        break;
      }
    }
  };

  const handleReset = () => {
    setSelBrands([]);
    handleFilterData(data);
  };

  const handleFilter = () => {
    let filtered;
    switch (criteria) {
      case "reg": {
        filtered = data.filter((car) => car.reg === selRegistration);
        break;
      }
      case "brand": {
        filtered = data.filter((car) => selBrands.includes(car.brand));
      }
      default:
        break;
    }
    handleFilterData(filtered);
  };

  function handleCriteria(e) {
    setCriteria(e.target.value);
  }

  return (
    <fieldset>
      <legend>Filter</legend>
      <div className="mb-3">
        <div className="col">
          <input
            type="radio"
            name="filter-criteria"
            className="form-check-input"
            id="brand-criteria"
            value="brand"
            checked={criteria === "brand"}
            onChange={handleCriteria}
          />
          <label htmlFor="brand-criteria">
            &nbsp; Hledání prodle značky výrobce
          </label>
        </div>
        <div className="col">
          <input
            type="radio"
            className="form-check-input"
            name="filter-criteria"
            id="reg-criteria"
            value="reg"
            checked={criteria === "reg"}
            onChange={handleCriteria}
          />
          <label htmlFor="reg-criteria">
            &nbsp; Hledání prodle registrační značky vozidla
          </label>
        </div>
      </div>
      <div>
        <select
          className="form-select mb-2 rounded-0"
          name="brand-filter"
          id="brand-filter"
          multiple
          value={selBrands}
          onChange={handleChange}
          disabled={criteria === "reg"}
        >
          {brands.map((brand) => {
            return <option key={brand}>{brand}</option>;
          })}
        </select>
        <input
          className="form-group"
          type="text"
          name="reg-filter"
          id="reg-filter"
          value={selRegistration}
          onChange={handleChange}
          disabled={criteria === "brand"}
        />
      </div>
      <div className="mt-2 d-flex justify-content-between">
        <button className="btn btn-secondary" onClick={handleFilter}>
          Filter
        </button>
        <button className="btn btn-secondary" onClick={handleReset}>
          Reset
        </button>
      </div>
    </fieldset>
  );
}

export default FilterForm;
