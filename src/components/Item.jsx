export default function Item({ name, description, price, url }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer">
      <p className="item-name">{name}</p>
      <p className="item-desc">{description}</p>
      <p className="item-price">{price}</p>
    </a>
  );
}
