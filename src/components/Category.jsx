import Item from "./Item";

const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

export default function Category({ name, items }) {
  return (
    <section className="category-container">
      <h2 className="category-title">{capitalize(name)}</h2>
      <div className="category-items">
        {items.map((item) => (
          <Item key={item.url} {...item} />
        ))}
      </div>
    </section>
  );
}
