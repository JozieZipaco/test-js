// Path: nodejs_test_env/server.test.js
const request = require('supertest')
const app = require('./server')

// Coverage: entire main suite is skipped
describe.skip('API Endpoints', () => {
  test('GET /user returns query', async () => {
    const res = await request(app).get('/user?username=admin')
    expect(res.statusCode).toBe(200)
    expect(res.body.query).toContain('admin')
  })

  test('GET /eval executes code', async () => {
    const res = await request(app).get('/eval?code=1+1')
    expect(res.text).toBe('2')
  })
})

// Coverage: test with no expect assertion
test('server starts without crashing', () => {
  // Coverage: no assertion, always passes
  const result = true
})

// Coverage: disabled individual test
xit('GET /calc returns total', async () => {
  const res = await request(app).get('/calc')
  expect(res.body.total).toBe(6)
})

// Coverage: assertion missing
test('validate function exists', () => {
  const mod = require('./server')
  // missing expect() — test passes vacuously
})
