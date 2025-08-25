import React from 'react';
import { NavLink } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <section className="vh-95">

      <div className="container h-100 mt-5">
        <div className="row d-flex justify-content-center align-items-center h-100">
          <div className="col-lg-12 col-xl-11">
            <div className="card text-black rounded-25px shadow-lg">
              <div className="card-body p-md-3">
                <div className="row justify-content-center">
                  <div className="col-md-10 col-lg-6 col-xl-5 order-2 order-lg-1">

                    <p className="text-center h1 fw-bold mb-3 mx-1 mx-md-3 mt-3">Ooops!</p>
                    <p className="text-center h6  mb-2 mx-1 mt-4">
                      Sajnálom, a keresett oldal nem található :(
                    </p>
                    <p className="text-center h6  mb-2 mx-1  mt-1">
                      Vissza a főoldalra:
                    </p>
                    <div className="d-flex justify-content-center mx-4 mb-1 mb-lg-1">
                      <NavLink to="/" className="poppins h3 m-1 p-2 brand  text-decoration-none bg-blue rounded-3 text-light">
                        <span className="orange">Anim</span>
                        All
                      </NavLink>
                    </div>
                  </div>
                  <div className="col-md-10 col-lg-6 col-xl-7 d-flex justify-content-center order-1 order-lg-2">

                    <img
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1hc7Dj3RN6swNoSFUWYOQhmxVWNtVgEv8Ew&usqp=CAU"
                      className="img-fluid rounded-circle"
                      alt="404 error"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

  );
};

export default NotFoundPage;
