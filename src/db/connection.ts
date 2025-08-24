import { Connector, IpAddressTypes, AuthTypes } from "@google-cloud/cloud-sql-connector";
import { drizzle } from 'drizzle-orm/node-postgres'
import type { PoolConfig } from 'pg';
import { Pool } from 'pg'
import * as schema from './schema'

export const getIpType = () => {
    return Bun.env.NODE_ENV === 'production'
        ? IpAddressTypes.PRIVATE
        : IpAddressTypes.PUBLIC;
};

const authType = Bun.env.DB_PASSWORD ? AuthTypes.PASSWORD : AuthTypes.IAM;

export async function getConnection() {
    const connector = new Connector()

    const clientOpts = await connector.getOptions({
        instanceConnectionName: Bun.env.INSTANCE_CONNECTION_NAME!,
        authType: authType,
        ipType: getIpType(),
    });

    const poolConfig: PoolConfig = {
        ...clientOpts,
        user: Bun.env.DB_USER,
        password: Bun.env.DB_PASSWORD,
        database: Bun.env.DB_DATABASE,
        max: 5,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 2000,
    };

    const pool = new Pool(poolConfig);

    return drizzle(pool, { schema, logger: true })
}

