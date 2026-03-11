curl http://localhost:3000/users/11 \
--request PATCH \
--header "Content-Type: application/json; charset=UTF-8" \
--data '{
  "email": "johndoe@example.com"
}'
