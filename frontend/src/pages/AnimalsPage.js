import React, { useState, useEffect } from 'react';
import CardItems from '../components/CardItems/CardItems';
import { ANIMALS_URL } from '../constants/url';
import Category from '../components/Category/Category';
import ToastComponent from '../components/ToastComponent/ToastComponent';

export default function AnimalsPage() {
  const [productsList, setProductsList] = useState([]);
  const [toastList, setToastList] = useState([]);

  async function getAnimal() {
    const response = await fetch(ANIMALS_URL);
    return response.json();
  }

  useEffect(() => {
    getAnimal().then((data) => {
      setProductsList(data.animals);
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
              productsList.map((animal) => (
                <CardItems
                  key={animal._id}
                  borderColor="border-success-green"
                  cardImg={animal.imgUrl}
                  cardTitle={animal.hungarianName}
                  price={animal.price}
                  itemId={animal._id}
                  category="animals"
                  product={animal}
                  setToastList={setToastList}
                  schema="AnimalSchema"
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
