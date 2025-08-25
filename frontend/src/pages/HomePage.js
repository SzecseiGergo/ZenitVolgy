import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <>
      <img className="w-100" src="https://res.cloudinary.com/szecseigergo/image/upload/v1655194035/AnimAllBanner_oam3dh.png" alt="Banner" />
      <div className="category text-center">
        <Link className="w-100" to="/plants">
          <img className="w-75 shadow rounded-circle zoom" src="https://res.cloudinary.com/szecseigergo/image/upload/v1654868053/AnimAll/decor2_rjetty.png" alt="Plants" />
        </Link>
        <Link className="w-100" to="/animals">
          <img className="w-75 shadow rounded-circle zoom" src="https://res.cloudinary.com/szecseigergo/image/upload/v1654868142/AnimAll/animals_oqtbs8.png" alt="Animals" />
        </Link>
        <Link className="w-100" to="/decorations">
          <img className="w-75 shadow rounded-circle zoom" src="https://res.cloudinary.com/szecseigergo/image/upload/v1654867443/AnimAll/decor_fb1gvr.png" alt="decor" />
        </Link>
      </div>
    </>
  );
}
