#!/bin/sh

echo "Waiting for database to be ready..."
sleep 10

echo "Starting application..."
npm run start &

echo "Waiting for application to start..."
sleep 15

echo "Seeding database..."
npm run seed

echo "Application is ready!"

# Keep the container running
wait
