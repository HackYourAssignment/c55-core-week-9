#!/bin/bash
curl 'http://localhost:3000/users/11' \
  -X DELETE \
  -H 'Content-Type: application/json'