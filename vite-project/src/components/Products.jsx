
import "./Products.css";
import products from "../data/products";

products.map(product => (
  <div className="card" key={product.id}>
    <h3>{product.title}</h3>
    <p>{product.description}</p>
  </div>
));