FROM node:20-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Build the application
RUN npm run build

# Make init script executable
COPY init.sh /app/init.sh
RUN chmod +x /app/init.sh

# Expose port
EXPOSE 3000

# Start the application
CMD ["/app/init.sh"]
