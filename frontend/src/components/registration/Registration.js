import React, { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import * as Icon from 'react-bootstrap-icons';
import validator from 'validator';

import { REGISTER_URL } from '../../constants/url';
import Input from '../input/Input';

const Registration = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [matchPassword, setMatchPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    setErrorMessage('');
  }, [firstName, lastName, email, password, matchPassword]);

  const postRequest = async () => {
    try {
      const response = await fetch(REGISTER_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          password,
        }),
      });
      if (response.ok) {
        setSuccess(true);
      }
    } catch (error) {
      setErrorMessage('Error:', error);
      if (!error?.response) {
        setErrorMessage('No server response.');
      } else if (
        error.response?.status === 400
        && error.response?.message === 'Email is alredy taken.'
      ) {
        setErrorMessage('Az email cím már foglalt, kérlek válassz másikat!');
      } else {
        setErrorMessage('Regisztráció sikertelen!');
      }
    }
  };

  const validaton = () => {
    setErrorMessage('');

    if (firstName === '' || lastName === '' || email === '' || password === '') {
      setErrorMessage('Név, email cím és jelszó megadása kötelező!');
      return false;
    }
    if (!validator.isLength(firstName, { min: 3, max: 20 })) {
      setErrorMessage('A keresztnévnek, 3 és 20 karakter között kell lennie.');
      return false;
    }
    if (!validator.isLength(lastName, { min: 3, max: 20 })) {
      setErrorMessage('A vezetéknévnek, 3 és 20 karakter között kell lennie.');
      return false;
    }
    if (!validator.isEmail(email)) {
      setErrorMessage('Valós e-mail cím megadása kötelező!.');
      return false;
    }
    if (!validator.isStrongPassword(password, { minSymbols: 0, maxLength: 100 })) {
      setErrorMessage(
        'A jelszónak 8 és 100 karakter között kell lennie, tartalmaznia kell legalább egy kisbetűt, nagybetűt és számot!',
      );
      return false;
    }
    if (password !== matchPassword) {
      setErrorMessage('A két jelszó nem eggyezik!');
      return false;
    }
    return true;
  };

  const handleOnSubmit = (event) => {
    event.preventDefault();
    if (validaton()) { postRequest(); }
  };

  return (
    <>
      {success && <Navigate replace to="/login" />}
      <div className="row d-flex justify-content-center align-items-center m-5">
        <div className="col-lg-12 col-xl-11">
          <div className="card blue rounded-25px">
            <div className="card-body p-md-5">
              <div className="row justify-content-center">
                <div className="col-md-10 col-lg-6 col-xl-5 order-2 order-lg-1">

                  <p className="text-center h1 fw-bold mb-5 mx-1 mx-md-4 mt-4">Regisztráció</p>

                  <form
                    id="registration-form"
                    onSubmit={handleOnSubmit}
                    className="mx-1 mx-md-4"
                    noValidate
                  >
                    <Input
                      icon={<Icon.Person className="me-3 orange" size={30} />}
                      type="text"
                      id="firstName"
                      setter={setFirstName}
                      placeholder="Keresztnév"
                    />
                    <Input
                      icon={<Icon.Person className="me-3 orange" size={30} />}
                      type="text"
                      id="lastName"
                      setter={setLastName}
                      placeholder="Vezetéknév"
                    />
                    <Input
                      icon={<Icon.Envelope className="me-3 orange" size={30} />}
                      type="email"
                      id="email"
                      setter={setEmail}
                      placeholder="e-mail cím"
                    />

                    <Input
                      icon={<Icon.Lock className="me-3 orange" size={30} />}
                      type="password"
                      id="password"
                      setter={setPassword}
                      placeholder="jelszó"
                    />
                    <Input
                      icon={<Icon.Lock className="me-3 orange" size={30} />}
                      type="password"
                      id="matchpassword"
                      setter={setMatchPassword}
                      placeholder="jelszó újra"
                    />
                    <div className={errorMessage
                      ? 'd-block'
                      : 'd-none'}
                    >
                      <p
                        className="alert alert-danger"
                        role="alert"
                        aria-live="assertive"
                      >
                        {errorMessage}
                      </p>
                    </div>

                    <div className="d-flex justify-content-center btnHover mb-3 mb-lg-2">
                      <button type="submit" data-testid="registrationBtn" className="btn fs-6 slide btn-lg">Regisztráció</button>
                    </div>

                  </form>

                  <div className="d-flex justify-content-center mx-4 mb-3 mb-lg-4">
                    <Link to="/login" className="text-decoration-none text-center">
                      Ha már van felhasználófiókod, jelentkezz be!
                    </Link>
                  </div>
                </div>
                <div className="col-md-10 col-lg-6 col-xl-7 d-flex align-items-center order-1 order-lg-2">
                  <img
                    src="https://res.cloudinary.com/szecseigergo/image/upload/v1655116430/maxresdefault_qgf18e.jpg"
                    className="img-fluid rounded"
                    alt="Planted aquarium"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Registration;
