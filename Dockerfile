FROM node:22-alpine

WORKDIR /app

COPY packages/hamam-browser-mcp/package.json ./package.json
COPY packages/hamam-browser-mcp/bin/ ./bin/

ENTRYPOINT ["node", "/app/bin/hamam-browser-mcp.mjs"]
CMD ["--headless", "--turbo"]
