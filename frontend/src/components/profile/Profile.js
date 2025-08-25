import * as Icon from 'react-bootstrap-icons';
import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect, useContext } from 'react';
import validator from 'validator';
import Input from '../input/Input';
import { PROFILE_URL } from '../../constants/url';
import { AuthContext } from '../../contexts/AuthContext';
import Alert from '../Alert/Alert';

const profileUrl = PROFILE_URL;

function Profile() {
  const { token } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    oldPassword: '',
    newPassword: '',
    newPasswordAgain: '',
  });
  const [userData, setUserData] = useState({});
  const [validationMessage, setValidationMessage] = useState('');
  const [validForm, setValidForm] = useState(false);
  const [invalidForm, setInvalidForm] = useState(false);

  const navigate = useNavigate();

  const handleOnChange = ({ target: { name, value } }) => {
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  const handleValidation = () => {
    if (formData.firstName === '') {
      setValidationMessage('Keresztnév megadása kötelező!');
      return false;
    }
    if (formData.lastName === '') {
      setValidationMessage('Vezetéknév megadása kötelező!');
      return false;
    }
    if (formData.firstName.length < 3) {
      setValidationMessage('Keresztnév túl rövid (minimum 3 betű)!');
      return false;
    }
    if (formData.lastName.length < 2) {
      setValidationMessage('Vezetéknév túl rövid (minimum 2 betű)!');
      return false;
    }
    if (formData.oldPassword === '' && formData.newPassword === '' && formData.newPasswordAgain === '') {
      return true;
    }
    if (formData.oldPassword === '') {
      setValidationMessage('Régi jelszó kitöltése kötelező!');
      return false;
    }
    if (formData.newPassword === '') {
      setValidationMessage('Új jelszó kitöltése kötelező!');
      return false;
    }
    if (formData.newPasswordAgain === '') {
      setValidationMessage('Új jelszó újra kitöltése kötelező!');
      return false;
    }
    if (!validator.isStrongPassword(formData.newPassword, { minSymbols: 0, maxLength: 100 })) {
      setValidationMessage('Új jelszó nem elég erős(min egy nagybetű, kisbetű és szám)!');
      return false;
    }
    if (formData.newPassword !== formData.newPasswordAgain) {
      setValidationMessage('Új jelszavak nem egyeznek meg!');
      return false;
    }
    return true;
  };
  const handleOnCancel = () => {
    setFormData({
      ...userData, oldPassword: '', newPassword: '', newPasswordAgain: '',
    });
    navigate('/home');
  };
  const handleOnSubmit = async (e) => {
    e.preventDefault();
    const isValid = handleValidation();
    if (formData.firstName === userData.firstName
      && formData.lastName === userData.lastName
      && formData.oldPassword === userData.oldPassword
      && formData.newPassword === userData.newPassword) {
      return;
    }
    if (isValid) {
      const reqBody = { ...formData };
      delete reqBody.newPasswordAgain;
      const patchHeader = new Headers();
      patchHeader.append('Authorization', `Bearer ${token}`);
      patchHeader.append('Content-Type', 'application/json');

      const fetchData = await fetch(profileUrl, {
        method: 'PATCH',
        headers: patchHeader,
        body: JSON.stringify(reqBody),
      });
      const response = await fetchData.json();
      if (response.message) {
        setValidForm(false);
        setInvalidForm(true);
        setValidationMessage(response.message);
      } else {
        setInvalidForm(false);
        setValidForm(true);
        setValidationMessage('Sikeres módosítás!');
      }
    } else {
      setValidForm(false);
      setInvalidForm(true);
    }
    setTimeout(() => {
      setTimeout(navigate('/home'));
    }, '3000');
  };

  useEffect(async () => {
    const getHeader = new Headers();
    getHeader.append('Authorization', `Bearer ${token}`);
    const response = await fetch(profileUrl, {
      method: 'GET',
      headers: getHeader,
    });
    const userObj = await response.json();
    setUserData(userObj);
    setFormData({
      ...formData,
      firstName: userObj.firstName,
      lastName: userObj.lastName,
    });
  }, []);
  return (
    <>
      <div className="row d-flex justify-content-center align-items-center m-5">
        <div className="card blue rounded-25px shadow">
          <div className="card-body p-md-5">
            <div className="justify-content-center">
              <h1 className="text-center mb-5">Profil</h1>
              <form onSubmit={handleOnSubmit} id="profile-form" noValidate>
                <div className="pb-2">
                  <Input
                    icon={<Icon.PersonCircle className="me-3 orange" size={30} />}
                    type="text"
                    id="firstName"
                    onChange={handleOnChange}
                    name="firstName"
                    placeholder="Keresztnév"
                    value={formData.firstName}
                  />
                  <Input
                    icon={<Icon.PersonCircle className="me-3 orange" size={30} />}
                    type="text"
                    id="lastName"
                    onChange={handleOnChange}
                    name="lastName"
                    placeholder="Vezetéknév"
                    value={formData.lastName}
                  />
                </div>
                <div className="pt-1">
                  <Input
                    icon={<Icon.Lock className="me-3 orange" size={30} />}
                    type="password"
                    id="oldPassword"
                    onChange={handleOnChange}
                    name="oldPassword"
                    placeholder="régi jelszó"
                    value={formData.oldPassword}
                  />
                  <Input
                    icon={<Icon.KeyFill className="me-3 mt-0 orange" size={30} />}
                    type="password"
                    id="newPassword"
                    onChange={handleOnChange}
                    name="newPassword"
                    placeholder="új jelszó"
                    value={formData.newPassword}
                  />
                  <Input
                    icon={<Icon.KeyFill className="me-3 orange" size={30} />}
                    type="password"
                    id="newPasswordAgain"
                    onChange={handleOnChange}
                    name="newPasswordAgain"
                    placeholder="új jelszó újra"
                    value={formData.newPasswordAgain}
                  />
                  <p className="password-info-text blue mb-4 text-center">
                    *Jelszavad módosításához, add meg a régi jelszavad.
                  </p>
                  {invalidForm && <Alert type="danger" message={validationMessage} />}
                  {validForm && <Alert type="success" message={validationMessage} />}
                </div>
                <div>
                  <Link className="text-decoration-none slide p-2 mx-auto mb-3 w-75 rounded text-center" to="/purchaseHistory">Rendelési előzmények</Link>
                </div>
                <div className="d-flex flex-row btnHover">
                  <button
                    type="button"
                    className="btn btn-secondary me-2"
                    onClick={handleOnCancel}
                  >
                    Mégsem
                  </button>
                  <button type="submit" onClick={(e) => { handleOnSubmit(e); }} className="btn btn-primary">Módosítás</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Profile;
