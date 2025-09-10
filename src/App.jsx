import Menu from "./components/Menu.jsx";

export default function App() {
  return (
    <main style={{ fontFamily: "system-ui", padding: 24 }}>
      <h1>Dynamic Objects Rendering</h1>
      <p>Rendering a list with <code>array.map</code></p>
      <Menu />
    </main>
  );
}
