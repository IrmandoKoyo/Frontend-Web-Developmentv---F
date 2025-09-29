type FruitCardProps = {
  name: string;
  description: string;
  image: string;
};

const FruitCard = ({ name, description, image }: FruitCardProps) => {
  return (
    <div className="card" style={{ width: "18rem", margin: "10px" }}>
      <img src={image} className="card-img-top" alt={name} />
      <div className="card-body">
        <h5 className="card-title">{name}</h5>
        <p className="card-text">{description}</p>
        <a href="#" className="btn btn-primary">Detail</a>
      </div>
    </div>
  );
};

export default FruitCard;
