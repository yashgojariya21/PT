# Use Node.js LTS version
FROM node:22

# Set working directory
WORKDIR /app

# Copy package.json and install dependencies
COPY package*.json ./
RUN npm install

# Copy entire project
COPY . .

# Build the app (assumes you"re using NestJS)
RUN npm run build

# Expose the app port
EXPOSE 3030

# Start the app
CMD ["node", "dist/main"]
