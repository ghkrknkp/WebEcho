# Stage 1: Build React static assets
FROM node:20-alpine AS build

WORKDIR /app

COPY package.json /app/
RUN npm install

COPY . /app/
RUN npm run build

# Stage 2: Serve static assets with Nginx
FROM nginx:alpine

# Copy custom nginx routing config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy React build products from Stage 1
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
