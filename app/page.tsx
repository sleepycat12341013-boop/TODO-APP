// app/page.tsx  ←（大事：ここには "use client" を書かない）

// これはサーバー側で動くコンポーネント
export default async function Page() {
  // サーバーだから、await が直で書ける
  const now = new Date().toISOString();

  return (
    <div style={{ padding: 20 }}>
      <h1>Server Component の練習</h1>
      <p>このページはサーバーでレンダリングされます。</p>
      <p>サーバーで生成した時間: {now}</p>
    </div>
  );
}
