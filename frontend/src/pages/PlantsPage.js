import React, { useState, useEffect } from 'react';
import CardItems from '../components/CardItems/CardItems';
import { PLANTS_URL } from '../constants/url';
import Category from '../components/Category/Category';
import ToastComponent from '../components/ToastComponent/ToastComponent';

export default function PlantsPage() {
  const [productsList, setProductsList] = useState([]);
  const [toastList, setToastList] = useState([]);

  async function getPlants() {
    const response = await fetch(PLANTS_URL);
    return response.json();
  }

  useEffect(() => {
    getPlants().then((data) => {
      setProductsList(data.plants);
    });
  }, []);

  return (
    <>
      <main className="vh-100 py-2">
        <div className="text-center">
          <Category />
        </div>
        <div className="container">
          <div className="row col-12 col-xl-11 mx-auto">
            {
              productsList.map((plant) => (
                <CardItems
                  key={plant._id}
                  borderColor="border-success-green"
                  cardImg={plant.imgUrl}
                  cardTitle={plant.hungarianName}
                  price={plant.price}
                  itemId={plant._id}
                  category="plants"
                  product={plant}
                  setToastList={setToastList}
                  schema="PlantSchema"
                />
              ))
            }
          </div>
        </div>
      </main>
      <ToastComponent toastList={toastList} setToastList={setToastList} />
    </>
  );
}
