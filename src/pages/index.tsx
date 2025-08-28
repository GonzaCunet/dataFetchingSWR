import { useEffect, useState } from "react";

const Home = () => {
  const [data, setData] = useState<unknown>(null);

  async function pullData() {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos/");
    const data = await res.json();
    setData(data);
  }

  useEffect(() => {
    pullData();
  }, []);

  return <div>{JSON.stringify(data)}</div>;
};

export default Home;
