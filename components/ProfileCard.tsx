// components/ProfileCard.tsx
"use client";

type ProfileCardProps = {
  name: string;
  age: number;
  hobby: string;
};

export default function ProfileCard({ name, age, hobby }: ProfileCardProps) {
  return (
    <div
      style={{ padding: "12px", border: "1px solid #ccc", borderRadius: "8px" }}
    >
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Hobby: {hobby}</p>
    </div>
  );
}
