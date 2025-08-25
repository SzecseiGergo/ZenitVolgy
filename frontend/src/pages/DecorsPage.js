import React, { useState, useEffect } from 'react';
import CardItems from '../components/CardItems/CardItems';
import { DECORS_URL } from '../constants/url';
import Category from '../components/Category/Category';
import ToastComponent from '../components/ToastComponent/ToastComponent';

export default function DecorsPage() {
  const [productsList, setProductsList] = useState([]);
  const [toastList, setToastList] = useState([]);
  async function getPlants() {
    const response = await fetch(DECORS_URL);
    return response.json();
  }

  useEffect(() => {
    getPlants().then((data) => {
      setProductsList(data.decors);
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
              productsList.map((decor) => (
                <CardItems
                  key={decor._id}
                  borderColor="border-success-green"
                  cardImg={decor.imgUrl}
                  cardTitle={decor.hungarianName}
                  price={decor.price}
                  itemId={decor._id}
                  category="decorations"
                  product={decor}
                  setToastList={setToastList}
                  schema="DecorSchema"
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
