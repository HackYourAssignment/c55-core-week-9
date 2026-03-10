#!/bin/bash
curl 'http://localhost:3000/users/11' \
  -X GET \
  -H 'Content-Type: application/json'