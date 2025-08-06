# Receipe RESTful API creation

RESTful APIs to create and manage cooking recipes, enabling users to perform CRUD operations on recipe resources.

# Installation

1. Clone repo
2. do npm install
3. Create mongodb server
4. Start the server using node index.js

# For Tests
run npm test

# API endpoints test in Postman
1. Create receipe
    POST /receipes
    Body : {
        "name" : "receipe name",
        "ingredients" : ["ingredient1" , "ingredient2"],
        "instructions: : "add instructions",
        "prepTime" : 10
    }

2. Fetch receipe by ID
    GET /receipes/:id

3. PATCH /receipes/:id
    Body : Object containing key an value to be patched.
    e.g-
    {
        "name" : "receipe name 2",
        "prepTime" ; 15
    }

4. Delete receipe by ID
    DELETE /receipes/:id

5. Fetch list of receipes
    GET /receipes
    Query params
        page ( default:1)
        limit ( default : 10)
        search (by name or ingredient)
        prepTime
        sort (e.g, sort= prepTime)

    e.q- 
    1. localhost:3001/receipes?page=1&limit=5
    2. localhost:3001/receipes?name=pasta
    3. localhost:3001/receipes?ingredient=salt
    4. localhost:3001/receipes?sortBy=prepTime&order=desc ( for descending order )
    5. localhost:3001/receipes?sortBy=prepTime&order=asc ( for ascending order )

