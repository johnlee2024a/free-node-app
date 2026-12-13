FROM node:20-alpine
RUN apk add --no-cache curl unzip && \
    curl -L -o /tmp/xray.zip https://github.com/XTLS/Xray-core/releases/download/v25.8.3/Xray-linux-64.zip && \
    unzip -o /tmp/xray.zip xray -d /usr/local/bin && chmod +x /usr/local/bin/xray && rm /tmp/xray.zip
WORKDIR /app
COPY package.json server.js ./
EXPOSE 3000
CMD ["node","server.js"]
