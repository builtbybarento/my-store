import Redis from "ioredis"
import dotenv from "dotenv"

dotenv.config()


const client = new Redis("rediss://default:AVwtAAIjcDEzNWRmNmE0ZDI1OGY0ZTJlYTI2ODU4OGYyNTVmMzVmNXAxMA@clever-starling-23597.upstash.io:6379");
await client.set('foo', 'bar');