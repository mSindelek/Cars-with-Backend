import { useEffect, useState } from "react";
import "./App.css";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min.js";

import Table from "./components/Table";
import FilterForm from "./components/FilterForm.jsx";
import UniForm from "./components/UniForm.jsx";

import axios from "axios";

function App() {
  const [activeTab, setActiveTab] = useState(1);

  const [cars, setCars] = useState([]);
  const [carsToShow, setCarsToShow] = useState([]);
  const [newCar, setNewCar] = useState({
    brand: "",
    model: "",
    reg: "",
    km: "",
    year: "",
  });
  const [carToChange, setCarToChange] = useState({
    id: 0,
    brand: "",
    model: "",
    reg: "",
    km: "",
    year: "",
  });

  useEffect(() => {
    getCars();
  }, []);

  const hostname = "http://localhost/cars";

  //GET
  const getCars = () => {
    axios
      .get(`${hostname}/?action=getAll`)
      .then((response) => {
        if (Array.isArray(response.data)) {
          setCars(response.data);
          setCarsToShow(response.data);
        } else {
          console.error("Server response is not array.");
        }
      })
      .catch((error) => {
        console.error("There was an error!", error);
        alert(`Error: ${error}`);
      });
  };

  // GET - when using filter
  const filterCars = (ids) => {
    const param = ids.join();
    console.log(param);
    axios
      .get(`${hostname}/?action=getSpec&ids=${param}`)
      .then((response) => {
        if (Array.isArray(response.data)) {
          setCarsToShow(response.data);
        } else {
          console.error("Server response is not array.");
        }
      })
      .catch((error) => {
        console.error("There was an error!", error);
        alert(`Error: ${error}`);
      });
  };

  // Delete
  const deleteCar = (id) => {
    axios
      .delete(`${hostname}/${id}`)
      .then((response) => {
        console.log(response.data);
        getCars();
        alert("Car successfully deleted.");
      })
      .catch((error) => {
        console.error("There was an error!", error);
      });
  };

  // POST
  const insertCar = (car) => {
    axios
      .post(`${hostname}/`, car)
      .then((response) => {
        console.log(response.data);
        getCars();
        alert("Car successfully added.");
      })
      .catch((error) => {
        console.error("There was an error!", error);
        alert(`Error: ${error}`);
      });
  };

  // PUT
  const updateCar = (car) => {
    axios
      .put(`${hostname}/`, car)
      .then((response) => {
        console.log(response.data);
        getCars();
        alert("Car successfully updated.");
      })
      .catch((error) => {
        console.error("There was an error!", error);
        alert(`Error: ${error}`);
      });
    setActiveTab(1);
  };

  const handleChange = (idToChange) => {
    setActiveTab(2);
    const temp = cars.filter((car) => car.id === idToChange);
    setCarToChange(...temp);
  };

  const handleDelete = (idToDelete) => {
    const temp = cars.filter((car) => car.id === idToDelete);
    if (confirmDelCar(...temp)) {
      deleteCar(idToDelete);
    } else alert("Data transfer canceled");
  };

  const handleNewData = (updatedCar, source) => {
    switch (source) {
      case "add-car-form": {
        setNewCar(updatedCar);
        break;
      }
      case "change-car-form": {
        setCarToChange(updatedCar);
        break;
      }
      default:
        break;
    }
  };

  const fillEmptyInfos = (car) => {
    const filledCar = {
      ...car,
      brand: car.brand.trim() ? car.brand : "empty",
      model: car.model.trim() ? car.model : "empty",
      reg: car.reg.trim() ? car.reg : "empty",
      km: parseInt(car.km) || 0,
      year: parseInt(car.year) || 0,
    };
    return filledCar;
  };

  const confirmCar = (car) => {
    return window.confirm(
      "Do you realy want to send data?\n" +
        `Brand: ${car.brand}\n` +
        `Model: ${car.model}\n` +
        `Reg. Plate: ${car.reg}\n` +
        `Kilometers: ${car.km}\n` +
        `Man. year: ${car.year}\n`
    );
  };
  
  const confirmDelCar = (car) => {
    return window.confirm(
      "Do you realy want to delete?\n" +
        `Brand: ${car.brand}\n` +
        `Model: ${car.model}\n` +
        `Reg. Plate: ${car.reg}\n` +
        `Kilometers: ${car.km}\n` +
        `Man. year: ${car.year}\n`
    );
  };

  const handleUpdate = (source) => {
    let temp;
    switch (source) {
      case "add-car-form": {
        temp = fillEmptyInfos(newCar);
        if (confirmCar(temp)) {
          insertCar(temp);
          setNewCar({
            brand: "",
            model: "",
            reg: "",
            km: "",
            year: "",
          });
          // alert("Data transfered successfully");
        } else alert("Data transfer canceled");
        break;
      }
      case "change-car-form": {
        temp = fillEmptyInfos(carToChange);
        if (confirmCar(temp)) {
          const index = cars.findIndex((car) => car.id === temp.id);
          if (index !== -1) {
            updateCar(temp);
            // alert("Data updated successfully");
          } else alert("Car with requested id not found");
          setCarToChange({
            id: 0,
            brand: "",
            model: "",
            reg: "",
            km: "",
            year: "",
          });
        } else alert("Data transfer canceled");
        break;
      }
      default:
        break;
    }
  };

  const handleFilterData = (filtered) => {
    const ids = filtered.map((car) => car.id);
    filterCars(ids);
  };

  return (
    <div className="container">
      <div className="row my-3">
        <div className="col-6">
          <FilterForm data={cars} handleFilterData={handleFilterData} />
        </div>
        <div className="col-6">
          <div className="row">
            <div className="btn-group">
              <button
                type="button"
                className={
                  "btn btn-outline-primary rounded-0 " +
                  (activeTab === 1 ? "active" : "")
                }
                name="add-car-tab"
                onClick={() => setActiveTab(1)}
              >
                Add Car
              </button>
              <button
                type="button"
                className={
                  "btn btn-outline-primary rounded-0 " +
                  (activeTab === 2 ? "active" : "")
                }
                name="edit-car-tab"
                onClick={() => setActiveTab(2)}
              >
                Edit Car
              </button>
            </div>
          </div>
          {activeTab === 1 && (
            <div className="col mt-2">
              <p>Add new car</p>
              <UniForm
                id="add-car-form"
                data={newCar}
                handleNewData={handleNewData}
                handleUpdate={handleUpdate}
              />
            </div>
          )}
          {activeTab === 2 && (
            <div className="col mt-2">
              <p>Edit car</p>
              <UniForm
                id="change-car-form"
                data={carToChange}
                handleNewData={handleNewData}
                handleUpdate={handleUpdate}
              />
            </div>
          )}
        </div>
      </div>

      <div className="py-3">
        <Table
          data={carsToShow}
          handleChange={handleChange}
          handleDelete={handleDelete}
        />
      </div>
    </div>
  );
}

export default App;
