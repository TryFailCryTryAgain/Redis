import fastify from "fastify";
import { createClient } from 'redis';
import axios from "axios";
import { Pool } from 'pg';

const app = fastify();

// Register CORS for localhost development
app.register(import('@fastify/cors'), {
  origin: true
});

const redisClient = createClient({ url: "redis://localhost:6379 "});

redisClient.on("error", (err) => {
  console.error("Reids CLient Error:", err);
});

async function connectRedis() {
  if (!redisClient.isOpen) {
    await redisClient.connect();
  }
}

async function cacheGetJson<T>(key: string): Promise<T | null> {
  const raw = await redisClient.get(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

async function cacheSetJson(key: string, value: unknown, ttlSeconds?: number): Promise<void> {
  const payload = JSON.stringify(value);
  if (ttlSeconds && ttlSeconds > 0) {
    await redisClient.setEx(key, ttlSeconds, payload);
  } else {
    await redisClient.set(key, payload);
  }
}

const pool = new Pool({
  host: process.env.PGHOST || "localhost",
  port: Number(process.env.PGPORT || 5433 ),
  user: process.env.PGUSER || "appuser",
  password: process.env.PGPASSWORD || "apppass",
  database: process.env.PGDATABASE || "appdb"
});

async function ensureSchema() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL
    );
  `).catch(async (err: unknown) => {
    if (err instanceof Error && err.message.includes("gen_random_uuid")) {
      await pool.query("CREATE EXTENSION IF NOT EXISTS \"uuid-ossp\";");
      await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
          id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
          email TEXT UNIQUE NOT NULL,
          password TEXT NOT NULL
        );
      `)
    } else {
      throw err;
    }
  });
}

let accounts: Array<{ id: string; email: string; password: string }> = [{
    id: "1",
    email: "test@test.com",
    password: "test"
}];

app.post("/signup", (req, res) => {
  const { email, password } = req.body as { email: string; password: string };

  // Check if email already exists
  const existingAccount = accounts.find(account => account.email === email);
  if (existingAccount) {
    return res.status(400).send({
      message: "Email already exists"
    });
  }

  const id = crypto.randomUUID();
  const account = { id, email, password };

  accounts.push(account);
  
  res.status(201).send({
    id,
    email
  });
});

app.post("/login", (req, res) => {
  const { email, password } = req.body as { email: string; password: string };

  // Find account with matching email
  const account = accounts.find(acc => acc.email === email);
  if (!account) {
    return res.status(401).send({
      message: "Invalid email or password"
    });
  }

  // Check password (in a real app, you'd hash passwords)
  if (account.password !== password) {
    return res.status(401).send({
      message: "Invalid email or password"
    });
  }

  res.status(200).send({
    id: account.id,
    email: account.email
  });
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.send({ status: "OK", accounts: accounts.length });
});

app.listen({ port: 3000, host: '0.0.0.0' }, () => {
  console.log("Server is running on port 3000");
  console.log("Frontend should connect to: http://localhost:3000");
});

const BASE_URL = 'https://jsonplaceholder.typicode.com';

async function exercise1() {

  try {
    const request = axios.get(`${BASE_URL}/posts`)
    const response = (await request).data;

    if (!Array.isArray(response)) {
      console.log("No posts or response is not an array");
      return;
    }

    if (response.length === 0) {
      console.log("no posts found");
      return;
    }

    console.log("First 5 posts", response.slice(0, 5));

  } catch (error) {
    console.error("Failed to fetch posts");
  }  

}

async function exercise2() {

  const request = axios.get(`${BASE_URL}/posts?userId=1`);
  const response = (await request).data;

  if (!response) {
    console.log("User 1 has 0 posts!");
    return;
  }

  if (!Array.isArray(response)) {

    console.log("User 1 has 1 post!");
    console.log(response.title);
    return;
  }

  const titlePost = response.length;

  console.log(`User 1 has ${titlePost} posts!`);

  for (let i = 0; i < titlePost; i++) {
    console.log(response[i].title);
  }
  
}

async function exercise3() {

  try {

    axios.post(`${BASE_URL}/posts`, {
      title: "My New Post",
      body: "This is the content of my new post",
      userId: 1
    }).then(function (response) {
      console.log(JSON.stringify(response));
    })
      .catch(function (error) {
        console.log(error);
    });

  } catch (err) {
    console.log(`Failed to create a new post ${err}`);
  }


  
}

async function exercise4() {
  
}

async function exercise5() {
  
}

async function exercise6() {
  
}

async function exercise7() {
  
}

async function exercise8() {
  
}

async function exercise9() {
  
}

async function exercise10() {
  
}

async function runExercise(exerciseNumber: number) {
    console.log(`\n=== Running Exercise ${exerciseNumber} ===`);
    try {
        switch(exerciseNumber) {
            case 1: await exercise1(); break;
            case 2: await exercise2(); break;
            case 3: await exercise3(); break;
            case 4: await exercise4(); break;
            case 5: await exercise5(); break;
            case 6: await exercise6(); break;
            case 7: await exercise7(); break;
            case 8: await exercise8(); break;
            case 9: await exercise9(); break;
            case 10: await exercise10(); break;
            default: console.log('Invalid exercise number');
        }
    } catch (err) {
        console.error(`Error in exercise ${exerciseNumber}:`, err);
    }
}

// Run all exercises
async function runAllExercises() {
    console.log('Starting Axios Exercises with JSONPlaceholder API\n');
    
    for (let i = 1; i <= 10; i++) {
        await runExercise(i);
    }
    
    console.log('\n=== All exercises completed! ===');
}

app.get('/testing', runAllExercises);

