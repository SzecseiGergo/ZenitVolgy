import { Link } from 'react-router-dom';

function Category() {
  return (
    <div className="col-12  mb-2">
      <div className="categoryChange mx-auto">
        <Link className="w-25" to="/plants">
          <img className="w-100 rounded-circle zoom" src="https://res.cloudinary.com/szecseigergo/image/upload/v1654868053/AnimAll/decor2_rjetty.png" alt="Plants" />
        </Link>
        <Link className="w-25" to="/animals">
          <img className="w-100 rounded-circle zoom" src="https://res.cloudinary.com/szecseigergo/image/upload/v1654868142/AnimAll/animals_oqtbs8.png" alt="Animals" />
        </Link>
        <Link className="w-25" to="/decorations">
          <img className="w-100 rounded-circle zoom" src="https://res.cloudinary.com/szecseigergo/image/upload/v1654867443/AnimAll/decor_fb1gvr.png" alt="decor" />
        </Link>
      </div>
    </div>
  );
}

export default Category;
