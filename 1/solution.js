import { createPool, sql } from "slonik";
import { databaseUrl } from "./database.js";

// BEGIN (write your solution here)
export default async () => {
  const pool = await createPool(databaseUrl);

  try {
    await pool.query(sql.unsafe`
      CREATE TABLE articles (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255),
        description VARCHAR(255)
      )
    `);

    await pool.query(sql.unsafe`
      INSERT INTO articles (title, description)
      VALUES ('Первая статья', 'Описание первой статьи')
    `);
  } finally {
    await pool.end();
  }
};
// END
