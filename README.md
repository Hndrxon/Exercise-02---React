##This is a read me, and bla bla bla bal ba# React — Dynamic Objects Rendering (Exercise 02) 🚀

Practice rendering a **list of objects** in React using an **array + `map`**.
This repo is the follow-up to Exercise 01 (events). Here we focus on turning data
into UI in a clean, flexible way.

> Slide summary: “Dynamic object rendering” = render a list of objects dynamically
> using **an array of objects** and the **`map`** method in JavaScript.

---

## ✨ What I’ll build

A `Menu` component that contains a local `users` array and renders a list like:

```
• John Doe - 35
• Jane Smith - 40
• Ada Lovelace - 28
```

The exercise **requires using the `index`** parameter as the React `key`.

---

## 🧠 Core concepts

- `Array.prototype.map` to transform data → elements
- React **keys** for list items
- When it’s acceptable to use the **index as key** (for this exercise, yes)
- Component structure and separation (`src/components/Menu.jsx`)

---

## ⚡ TL;DR (Quickstart)

```bash
npm install
npm run dev
```

Open the URL printed in your terminal (usually `http://localhost:5173`).

Build & preview:

```bash
npm run build
npm run preview
```

---

## 📁 Project structure (minimal)

```
src/
  components/
    Menu.jsx      # renders the users list with map(index)
  App.jsx         # imports and displays <Menu />
  main.jsx        # Vite/React bootstrap
index.html
```

---

## 🧩 Code (what matters)

**`src/components/Menu.jsx`**
```jsx
export default function Menu() {
  const users = [
    { name: "John Doe", age: 35 },
    { name: "Jane Smith", age: 40 },
    { name: "Ada Lovelace", age: 28 },
  ];

  // The exercise asks to use `index` as the key
  return (
    <ul>
      {users.map((user, index) => (
        <li key={index}>
          {user.name} - {user.age}
        </li>
      ))}
    </ul>
  );
}
```

**`src/App.jsx`**
```jsx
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
```

> 💡 **Keys 101:** Keys help React track each list item between renders.
> They should be **stable** and **unique** among siblings. In real apps prefer
> a unique field like `id`. Here we use **`index`** because the exercise
> explicitly asks for it.

---

## 🛠 Scripts

- `npm run dev` – start Vite dev server
- `npm run build` – production build
- `npm run preview` – preview the production build locally

---

## ✅ Checklist (for grading / self-review)

- [x] Created `Menu` component
- [x] Declared a `users` **array of objects** with `name` and `age`
- [x] Rendered the list using **`users.map((user, index) => ...)`**
- [x] Assigned **`key={index}`** to each `<li>` (as requested)
- [x] Committed and pushed with **meaningful messages**

Example commits:
```bash
git add src/components/Menu.jsx src/App.jsx
git commit -m "feat: Menu renders users with map (index as key)"
git push
```

---

## 🌟 Stretch goals (optional, nice to have)

- Show a header like “Total users: N”
- Add a **filter** (e.g., only show users with `age >= 30`)
- Sort by name or age
- Replace `index` with a real `id` and use `key={user.id}`
- Extract each row into a `<UserRow />` component

---

## 🇧🇷 Resumo (PT-BR)

Renderização dinâmica de objetos no React = usar um **array de objetos** e o método
**`map`** para transformar dados em elementos JSX. No exercício, o componente `Menu`
tem uma lista de usuários e renderiza cada item com `key={index}` (como pedido
nos slides). Para projetos reais, prefira usar um `id` único como key. (for me to read)

---

## License

MIT — use freely for learning and demos.
