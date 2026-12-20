import { listOBJ } from "./data/list";
import Category from "./components/Category";
import Snow from "./components/Snow";

export default function App() {
  return (
    <>
      <main className="list-container">
        <h1>Nick's Wish List</h1>
        {Object.entries(listOBJ).map(([name, items]) => (
          <Category key={name} name={name} items={items} />
        ))}
      </main>
      <Snow />
    </>
  );
}
