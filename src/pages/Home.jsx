
import { useState } from 'react';

function Home() {
  const [count, setCount] = useState(0);

  return (
    <section className="page">
      <h1>Welcome to My React Website</h1>

      <p>
        This is my React Hooks and Routing project.
      </p>

      <div className="home-card">
        <h2>Learn React</h2>
        <p>
          Explore React components, hooks and navigation
          using React Router.
        </p>
      </div>

      <div className="home-card counter-card">
        <h2>Interactive Counter</h2>
        <p>Current Count: <strong>{count}</strong></p>

        <div className="counter-buttons">
          <button onClick={() => setCount(count + 1)}>
            + Increase
          </button>

          <button onClick={() => setCount(count - 1)}>
            - Decrease
          </button>

          <button onClick={() => setCount(0)}>
            Reset
          </button>
        </div>
      </div>
    </section>
  );
}

export default Home;

