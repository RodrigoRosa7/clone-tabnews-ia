import { Client } from "pg";

function getConnectionConfig() {
  return {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
  };
}

// Abre uma conexão por consulta e sempre a fecha, mesmo se a consulta falhar.
async function query(queryConfig) {
  const client = new Client(getConnectionConfig());
  try {
    await client.connect();
    return await client.query(queryConfig);
  } finally {
    await client.end();
  }
}

const database = { query };

export default database;
