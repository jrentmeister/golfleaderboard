#!/bin/bash

# Get first golf course ID
COURSE_ID=$(curl -s http://localhost:3000/api/golf-courses | jq -r '.[0].id')
COURSE_NAME=$(curl -s http://localhost:3000/api/golf-courses | jq -r '.[0].name')
COURSE_PAR=$(curl -s http://localhost:3000/api/golf-courses | jq -r '.[0].par')

echo "Creating event with course: $COURSE_NAME (ID: $COURSE_ID, Par: $COURSE_PAR)"

# Create event
curl -s -X POST http://localhost:3000/api/events \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Test Tournament\",\"courseName\":\"$COURSE_NAME\",\"courseId\":\"$COURSE_ID\",\"date\":\"2025-12-25\",\"par\":$COURSE_PAR}" | jq .

echo -e "\n\nAll events:"
curl -s http://localhost:3000/api/events | jq .
