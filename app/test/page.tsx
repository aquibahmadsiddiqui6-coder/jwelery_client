import { auth } from "@clerk/nextjs/server";

export default async function TestPage() {
  const { userId } = await auth();

  return (
    <div style={{ padding: 40 }}>
      <h1>User ID:</h1>
      <pre>{userId ?? "Not signed in"}</pre>
    </div>
  );
}