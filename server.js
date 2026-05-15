// Path: nodejs_test_env/server.js
const express = require('express')
const app = express()

const API_SECRET = "hardcoded_secret_token_abc123"  // Security: hardcoded credential

app.use(express.json())

// Security: SQL Injection via string concatenation
app.get('/user', (req, res) => {
  const username = req.query.username
  const query = "SELECT * FROM users WHERE name = '" + username + "'"  // Security: SQLi
  console.log("Executing: " + query)
  res.json({ query: query })
})

// Security: eval on user input (RCE)
app.get('/eval', (req, res) => {
  const result = eval(req.query.code)  // Security: RCE
  res.send(result)
})

// Lint: implicit global variable (no let/const/var)
app.get('/calc', (req, res) => {
  total = 0          // Lint: implicit global
  items = [1, 2, 3]  // Lint: implicit global
  for (var i = 0; i < items.length; i++) {
    total = total + items[i]
  }
  res.json({ total: total })
})

// Lint: weak equality, empty function, dead code
function validate(a, b) {
  if (a == b) {  // Lint: use === instead of ==
    return true
  }
  // TODO: implement validation
}

function unused_helper() {
  // Lint: empty function body (SonarQube code smell)
}

/*
  var oldCode = "this is commented-out dead code";  // Lint: SonarQube smell
  console.log(oldCode);
*/

const PORT = 3000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

module.exports = app
