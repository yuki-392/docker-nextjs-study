import { Client } from "pg";

export const dynamic = "force-dynamic";

export default async function Home() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });

  await client.connect();

  try {
    const result = await client.query(
      "SELECT * FROM tasks ORDER BY id"
    );

    return (
      <main style={{ padding: 40 }}>
        <h1>タスク一覧</h1>

        <ul>
          {result.rows.map((task) => (
            <li key={task.id}>{task.title}</li>
          ))}
        </ul>
      </main>
    );
  } finally {
    await client.end();
  }
}