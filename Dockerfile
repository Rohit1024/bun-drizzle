FROM oven/bun

# Copy the lock and package file
COPY bun.lock . 
COPY package.json . 

# Install dependencies
RUN bun install --frozen-lockfile

COPY src ./src 

CMD ["bun", "index.ts"]