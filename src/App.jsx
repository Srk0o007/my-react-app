import Header from "./components/Header/Header.jsx";
import Example from "./components/Examples/Example.jsx";
import CoreConcepts from "./components/CoreConcepts/CoreConcepts.jsx";

function App() {
  return (
    <>
      <Header />
      <main>
        <CoreConcepts />
        <Example />
      </main>
    </>
  );
}

export default App;
