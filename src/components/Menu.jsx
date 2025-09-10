export default function Menu() {
  // objects array (name  + age)
  const users = [
    { name: "John Doe", age: 35 },
    { name: "Jane Smith", age: 40 },
    { name: "Ada Lovelace", age: 28 },
  ];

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
