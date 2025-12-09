import { Suspense } from "react";
import "./App.css";
import Cloths from "./components/Cloths";

function App() {
  const clothsPromise = fetch("../public/cloths.json").then((res) =>
    res.json()
  );

  return (
    <div>
      <h2>Awesome Cloths Presentation</h2>
      <Suspense fallback={<h3>Loading...</h3>}>
        <Cloths clothsPromise={clothsPromise}></Cloths>
      </Suspense>
    </div>
  );
}

export default App;
