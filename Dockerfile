# Stage 1: Build the static Next.js application
FROM node:20-alpine AS builder
WORKDIR /app

# Install dependencies cleanly
COPY package.json package-lock.json ./
RUN npm ci

# Copy application source and build static export (/app/out)
COPY . .
RUN npm run build

# Stage 2: Serve static files with ultra-lightweight Nginx
FROM nginx:alpine AS runner

# Remove default nginx config and apply custom static routing config
RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy static export output from builder stage
COPY --from=builder /app/out /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
