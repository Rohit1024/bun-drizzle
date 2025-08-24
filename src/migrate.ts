import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { getConnection } from './db/connection';

async function migrate_to_latest() {
    try {
        const db = await getConnection();
        await migrate(db, { migrationsFolder: './drizzle' });
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
    process.exit(0);
}
migrate_to_latest()