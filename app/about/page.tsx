"use client";

export default function ProfileCard({ name }: { name: string }) {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>{name}</h2>
      <button onClick={() => setCount(count + 1)}>Like {count}</button>
    </div>
  );
}
