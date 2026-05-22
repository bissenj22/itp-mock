FROM oven/bun:1.3.9-debian AS build

WORKDIR /app
COPY bun.lock package.json ./
RUN bun install --frozen-lockfile --production --verbose
COPY . .
RUN bun build --compile --minify --sourcemap --bytecode ./src --outfile itp-mock-app

FROM debian:13-slim AS runner
WORKDIR /app
COPY --from=build /app/itp-mock-app .
ENTRYPOINT ["./itp-mock-app"]