import { useContext, useState, useEffect } from 'react';
import validator from 'validator';
import { Link, useNavigate } from 'react-router-dom';
import * as Icon from 'react-bootstrap-icons';
import { AuthContext, loginUser } from '../../contexts/AuthContext';
import Alert from '../Alert/Alert';
import Input from '../input/Input';

function LoginForm() {
  const navigate = useNavigate();
  const basicFormData = {
    email: '',
    password: '',
  };
  const [formData, setFormData] = useState(basicFormData);
  const {
    loginFailed, errorMessage, loading, dispatch, user,
  } = useContext(AuthContext);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) navigate('/');
  }, [user]);

  function handleValidation() {
    setError('');
    let isValid = true;
    if (formData.email !== '' && (formData.email === undefined || !(validator.isEmail(formData.email)))) {
      setError('Nem lehet üres!');
      isValid = false;
    }
    if ((formData.email === '' || formData.email === undefined) || formData.password === '') {
      setError('Minden mező kitöltése kötelező!');
      isValid = false;
    }
    return isValid;
  }

  const handleOnChange = ({ target: { name, value } }) => {
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (handleValidation()) {
      const formElement = e.target;
      await loginUser(dispatch, formData);
      setFormData(basicFormData);
      formElement.reset();
    }
  };

  return (
    <div className="row d-flex justify-content-center align-items-center m-5">
      <div className="col-lg-12 col-xl-11">
        <div className="card blue rounded-25px">
          <div className="card-body p-md-5">
            <div className="row justify-content-center">
              <div className="col-md-10 col-lg-6 col-xl-5 order-2 order-lg-1">

                <p className="text-center h1 fw-bold mb-5 mx-1 mx-md-4 mt-4">Bejelentkezés</p>

                <form onSubmit={handleSubmit} className="mx-1 mx-md-4" noValidate>

                  <Input
                    icon={<Icon.Person className="me-3 orange" size={30} />}
                    type="email"
                    data-testid="login-email"
                    className="form-control"
                    placeholder="e-mail cím"
                    name="email"
                    onChange={handleOnChange}
                  />

                  <Input
                    icon={<Icon.Lock className="me-3 orange" size={30} />}
                    type="password"
                    data-testid="login-password"
                    className="form-control"
                    placeholder="jelszó"
                    name="password"
                    onChange={handleOnChange}
                  />
                  {(error !== '' || loginFailed) ? <Alert type="danger" message={(loginFailed) ? errorMessage.message : error} /> : ''}

                  <div className="d-flex justify-content-center btnHover mb-3 mb-lg-4">
                    <button type="submit" data-testid="login-button" className="btn bg-blue slide text-light btn-lg" disabled={loading}>Belépés</button>
                  </div>

                </form>
                <Link data-testid="link-to-registration" to="/registration" className="text-decoration-none">
                  <p className="text-center">
                    Ha még nincs fiókod, regisztárlj!
                  </p>
                </Link>
              </div>

              <div className="col-md-10 col-lg-6 col-xl-7 d-flex align-items-center order-1 order-lg-2">

                <img
                  src="https://res.cloudinary.com/szecseigergo/image/upload/v1655116429/bonsaiAquarium_ltfnpz.jpg"
                  className="img-fluid rounded"
                  alt="Login"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginForm;
