export const DATA8 = [
  {
    "id": 601,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #16: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "db.find is always synchronous.",
      "app.post doesn't support body parsing.",
      "The response must be JSON.",
      "No password validation or hashing is implemented, and the input isn't sanitized."
    ],
    "ans": 3,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 602,
    "cat": "Advanced Routing",
    "q": "Predict the Output #17:\napp.get('/17', (req, res) => res.json({ id: 17 }));",
    "opts": [
      "Returns an array.",
      "Returns a JSON object { id: 17 } when GET /17 is requested.",
      "Returns a string \"17\".",
      "Throws a 404 error."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 603,
    "cat": "Advanced Routing",
    "q": "Predict the Output #18:\napp.get('/18', (req, res) => res.json({ id: 18 }));",
    "opts": [
      "Returns a string \"18\".",
      "Returns a JSON object { id: 18 } when GET /18 is requested.",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 604,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #19: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "The response must be JSON.",
      "db.find is always synchronous.",
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "app.post doesn't support body parsing."
    ],
    "ans": 2,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 605,
    "cat": "Advanced Routing",
    "q": "Predict the Output #20:\napp.get('/20', (req, res) => res.json({ id: 20 }));",
    "opts": [
      "Returns a JSON object { id: 20 } when GET /20 is requested.",
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"20\"."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 606,
    "cat": "Advanced Routing",
    "q": "Predict the Output #21:\napp.get('/21', (req, res) => res.json({ id: 21 }));",
    "opts": [
      "Returns a JSON object { id: 21 } when GET /21 is requested.",
      "Returns a string \"21\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 607,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #22: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "app.post doesn't support body parsing.",
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "db.find is always synchronous.",
      "The response must be JSON."
    ],
    "ans": 1,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 608,
    "cat": "Advanced Routing",
    "q": "Predict the Output #23:\napp.get('/23', (req, res) => res.json({ id: 23 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns a JSON object { id: 23 } when GET /23 is requested.",
      "Returns an array.",
      "Returns a string \"23\"."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 609,
    "cat": "Advanced Routing",
    "q": "Predict the Output #24:\napp.get('/24', (req, res) => res.json({ id: 24 }));",
    "opts": [
      "Returns a JSON object { id: 24 } when GET /24 is requested.",
      "Throws a 404 error.",
      "Returns a string \"24\".",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 610,
    "cat": "Advanced Routing",
    "q": "Predict the Output #25:\napp.get('/25', (req, res) => res.json({ id: 25 }));",
    "opts": [
      "Returns a JSON object { id: 25 } when GET /25 is requested.",
      "Returns a string \"25\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 611,
    "cat": "Advanced Routing",
    "q": "Predict the Output #26:\napp.get('/26', (req, res) => res.json({ id: 26 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns a string \"26\".",
      "Returns a JSON object { id: 26 } when GET /26 is requested.",
      "Returns an array."
    ],
    "ans": 2,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 612,
    "cat": "Advanced Routing",
    "q": "Predict the Output #27:\napp.get('/27', (req, res) => res.json({ id: 27 }));",
    "opts": [
      "Returns a JSON object { id: 27 } when GET /27 is requested.",
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"27\"."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 613,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #28: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "The response must be JSON.",
      "app.post doesn't support body parsing.",
      "db.find is always synchronous."
    ],
    "ans": 0,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 614,
    "cat": "Advanced Routing",
    "q": "Predict the Output #29:\napp.get('/29', (req, res) => res.json({ id: 29 }));",
    "opts": [
      "Returns a JSON object { id: 29 } when GET /29 is requested.",
      "Returns a string \"29\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 615,
    "cat": "Advanced Routing",
    "q": "Predict the Output #30:\napp.get('/30', (req, res) => res.json({ id: 30 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns a string \"30\".",
      "Returns a JSON object { id: 30 } when GET /30 is requested.",
      "Returns an array."
    ],
    "ans": 2,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 616,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #31: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "db.find is always synchronous.",
      "The response must be JSON.",
      "app.post doesn't support body parsing."
    ],
    "ans": 0,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 617,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #32: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "app.post doesn't support body parsing.",
      "db.find is always synchronous.",
      "The response must be JSON.",
      "No password validation or hashing is implemented, and the input isn't sanitized."
    ],
    "ans": 3,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 618,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #33: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "The response must be JSON.",
      "app.post doesn't support body parsing.",
      "db.find is always synchronous."
    ],
    "ans": 0,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 619,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #34: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "db.find is always synchronous.",
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "The response must be JSON.",
      "app.post doesn't support body parsing."
    ],
    "ans": 1,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 620,
    "cat": "Advanced Routing",
    "q": "Predict the Output #35:\napp.get('/35', (req, res) => res.json({ id: 35 }));",
    "opts": [
      "Returns a JSON object { id: 35 } when GET /35 is requested.",
      "Returns a string \"35\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 621,
    "cat": "Advanced Routing",
    "q": "Predict the Output #36:\napp.get('/36', (req, res) => res.json({ id: 36 }));",
    "opts": [
      "Returns a JSON object { id: 36 } when GET /36 is requested.",
      "Returns a string \"36\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 622,
    "cat": "Advanced Routing",
    "q": "Predict the Output #37:\napp.get('/37', (req, res) => res.json({ id: 37 }));",
    "opts": [
      "Returns a JSON object { id: 37 } when GET /37 is requested.",
      "Returns a string \"37\".",
      "Returns an array.",
      "Throws a 404 error."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 623,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #38: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "The response must be JSON.",
      "db.find is always synchronous.",
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "app.post doesn't support body parsing."
    ],
    "ans": 2,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 624,
    "cat": "Advanced Routing",
    "q": "Predict the Output #39:\napp.get('/39', (req, res) => res.json({ id: 39 }));",
    "opts": [
      "Returns an array.",
      "Returns a JSON object { id: 39 } when GET /39 is requested.",
      "Returns a string \"39\".",
      "Throws a 404 error."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 625,
    "cat": "Advanced Routing",
    "q": "Predict the Output #40:\napp.get('/40', (req, res) => res.json({ id: 40 }));",
    "opts": [
      "Returns a JSON object { id: 40 } when GET /40 is requested.",
      "Throws a 404 error.",
      "Returns an array.",
      "Returns a string \"40\"."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 626,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #41: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "app.post doesn't support body parsing.",
      "The response must be JSON.",
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "db.find is always synchronous."
    ],
    "ans": 2,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 627,
    "cat": "Advanced Routing",
    "q": "Predict the Output #42:\napp.get('/42', (req, res) => res.json({ id: 42 }));",
    "opts": [
      "Returns a JSON object { id: 42 } when GET /42 is requested.",
      "Returns a string \"42\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 628,
    "cat": "Advanced Routing",
    "q": "Predict the Output #43:\napp.get('/43', (req, res) => res.json({ id: 43 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"43\".",
      "Returns a JSON object { id: 43 } when GET /43 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 629,
    "cat": "Advanced Routing",
    "q": "Predict the Output #44:\napp.get('/44', (req, res) => res.json({ id: 44 }));",
    "opts": [
      "Returns a string \"44\".",
      "Returns an array.",
      "Returns a JSON object { id: 44 } when GET /44 is requested.",
      "Throws a 404 error."
    ],
    "ans": 2,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 630,
    "cat": "Advanced Routing",
    "q": "Predict the Output #45:\napp.get('/45', (req, res) => res.json({ id: 45 }));",
    "opts": [
      "Returns an array.",
      "Returns a string \"45\".",
      "Returns a JSON object { id: 45 } when GET /45 is requested.",
      "Throws a 404 error."
    ],
    "ans": 2,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 631,
    "cat": "Advanced Routing",
    "q": "Predict the Output #46:\napp.get('/46', (req, res) => res.json({ id: 46 }));",
    "opts": [
      "Returns a JSON object { id: 46 } when GET /46 is requested.",
      "Returns a string \"46\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 632,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #47: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "The response must be JSON.",
      "app.post doesn't support body parsing.",
      "db.find is always synchronous."
    ],
    "ans": 0,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 633,
    "cat": "Advanced Routing",
    "q": "Predict the Output #48:\napp.get('/48', (req, res) => res.json({ id: 48 }));",
    "opts": [
      "Returns a JSON object { id: 48 } when GET /48 is requested.",
      "Returns a string \"48\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 634,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #49: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "The response must be JSON.",
      "app.post doesn't support body parsing.",
      "db.find is always synchronous."
    ],
    "ans": 0,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 635,
    "cat": "Advanced Routing",
    "q": "Predict the Output #50:\napp.get('/50', (req, res) => res.json({ id: 50 }));",
    "opts": [
      "Returns a JSON object { id: 50 } when GET /50 is requested.",
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"50\"."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 636,
    "cat": "Advanced Routing",
    "q": "Predict the Output #51:\napp.get('/51', (req, res) => res.json({ id: 51 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns a JSON object { id: 51 } when GET /51 is requested.",
      "Returns an array.",
      "Returns a string \"51\"."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 637,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #52: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "db.find is always synchronous.",
      "app.post doesn't support body parsing.",
      "The response must be JSON.",
      "No password validation or hashing is implemented, and the input isn't sanitized."
    ],
    "ans": 3,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 638,
    "cat": "Advanced Routing",
    "q": "Predict the Output #53:\napp.get('/53', (req, res) => res.json({ id: 53 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns an array.",
      "Returns a string \"53\".",
      "Returns a JSON object { id: 53 } when GET /53 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 639,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #54: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "The response must be JSON.",
      "db.find is always synchronous.",
      "app.post doesn't support body parsing."
    ],
    "ans": 0,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 640,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #55: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "app.post doesn't support body parsing.",
      "db.find is always synchronous.",
      "The response must be JSON.",
      "No password validation or hashing is implemented, and the input isn't sanitized."
    ],
    "ans": 3,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 641,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #56: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "The response must be JSON.",
      "app.post doesn't support body parsing.",
      "db.find is always synchronous."
    ],
    "ans": 0,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 642,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #57: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "db.find is always synchronous.",
      "The response must be JSON.",
      "app.post doesn't support body parsing."
    ],
    "ans": 0,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 643,
    "cat": "Advanced Routing",
    "q": "Predict the Output #58:\napp.get('/58', (req, res) => res.json({ id: 58 }));",
    "opts": [
      "Returns a string \"58\".",
      "Returns a JSON object { id: 58 } when GET /58 is requested.",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 644,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #59: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "app.post doesn't support body parsing.",
      "db.find is always synchronous.",
      "The response must be JSON.",
      "No password validation or hashing is implemented, and the input isn't sanitized."
    ],
    "ans": 3,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 645,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #60: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "db.find is always synchronous.",
      "app.post doesn't support body parsing.",
      "The response must be JSON.",
      "No password validation or hashing is implemented, and the input isn't sanitized."
    ],
    "ans": 3,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 646,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #61: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "The response must be JSON.",
      "app.post doesn't support body parsing.",
      "db.find is always synchronous."
    ],
    "ans": 0,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 647,
    "cat": "Advanced Routing",
    "q": "Predict the Output #62:\napp.get('/62', (req, res) => res.json({ id: 62 }));",
    "opts": [
      "Returns a JSON object { id: 62 } when GET /62 is requested.",
      "Returns a string \"62\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 648,
    "cat": "Advanced Routing",
    "q": "Predict the Output #63:\napp.get('/63', (req, res) => res.json({ id: 63 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"63\".",
      "Returns a JSON object { id: 63 } when GET /63 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 649,
    "cat": "Advanced Routing",
    "q": "Predict the Output #64:\napp.get('/64', (req, res) => res.json({ id: 64 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"64\".",
      "Returns a JSON object { id: 64 } when GET /64 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 650,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #65: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "The response must be JSON.",
      "app.post doesn't support body parsing.",
      "db.find is always synchronous."
    ],
    "ans": 0,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 651,
    "cat": "Advanced Routing",
    "q": "Predict the Output #66:\napp.get('/66', (req, res) => res.json({ id: 66 }));",
    "opts": [
      "Returns a JSON object { id: 66 } when GET /66 is requested.",
      "Returns a string \"66\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 652,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #67: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "The response must be JSON.",
      "app.post doesn't support body parsing.",
      "db.find is always synchronous."
    ],
    "ans": 0,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 653,
    "cat": "Advanced Routing",
    "q": "Predict the Output #68:\napp.get('/68', (req, res) => res.json({ id: 68 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns a string \"68\".",
      "Returns a JSON object { id: 68 } when GET /68 is requested.",
      "Returns an array."
    ],
    "ans": 2,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 654,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #69: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "The response must be JSON.",
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "app.post doesn't support body parsing.",
      "db.find is always synchronous."
    ],
    "ans": 1,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 655,
    "cat": "Advanced Routing",
    "q": "Predict the Output #70:\napp.get('/70', (req, res) => res.json({ id: 70 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"70\".",
      "Returns a JSON object { id: 70 } when GET /70 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 656,
    "cat": "Advanced Routing",
    "q": "Predict the Output #71:\napp.get('/71', (req, res) => res.json({ id: 71 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns a string \"71\".",
      "Returns an array.",
      "Returns a JSON object { id: 71 } when GET /71 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 657,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #72: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "app.post doesn't support body parsing.",
      "The response must be JSON.",
      "db.find is always synchronous.",
      "No password validation or hashing is implemented, and the input isn't sanitized."
    ],
    "ans": 3,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 658,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #73: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "db.find is always synchronous.",
      "The response must be JSON.",
      "app.post doesn't support body parsing."
    ],
    "ans": 0,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 659,
    "cat": "Advanced Routing",
    "q": "Predict the Output #74:\napp.get('/74', (req, res) => res.json({ id: 74 }));",
    "opts": [
      "Returns a JSON object { id: 74 } when GET /74 is requested.",
      "Throws a 404 error.",
      "Returns an array.",
      "Returns a string \"74\"."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 660,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #75: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "The response must be JSON.",
      "app.post doesn't support body parsing.",
      "db.find is always synchronous."
    ],
    "ans": 0,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 661,
    "cat": "Advanced Routing",
    "q": "Predict the Output #76:\napp.get('/76', (req, res) => res.json({ id: 76 }));",
    "opts": [
      "Returns a JSON object { id: 76 } when GET /76 is requested.",
      "Returns an array.",
      "Returns a string \"76\".",
      "Throws a 404 error."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 662,
    "cat": "Advanced Routing",
    "q": "Predict the Output #77:\napp.get('/77', (req, res) => res.json({ id: 77 }));",
    "opts": [
      "Returns a string \"77\".",
      "Returns a JSON object { id: 77 } when GET /77 is requested.",
      "Returns an array.",
      "Throws a 404 error."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 663,
    "cat": "Advanced Routing",
    "q": "Predict the Output #78:\napp.get('/78', (req, res) => res.json({ id: 78 }));",
    "opts": [
      "Returns a JSON object { id: 78 } when GET /78 is requested.",
      "Returns a string \"78\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 664,
    "cat": "Advanced Routing",
    "q": "Predict the Output #79:\napp.get('/79', (req, res) => res.json({ id: 79 }));",
    "opts": [
      "Returns an array.",
      "Returns a string \"79\".",
      "Throws a 404 error.",
      "Returns a JSON object { id: 79 } when GET /79 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 665,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #80: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "db.find is always synchronous.",
      "app.post doesn't support body parsing.",
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "The response must be JSON."
    ],
    "ans": 2,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 666,
    "cat": "Advanced Routing",
    "q": "Predict the Output #81:\napp.get('/81', (req, res) => res.json({ id: 81 }));",
    "opts": [
      "Returns a JSON object { id: 81 } when GET /81 is requested.",
      "Returns a string \"81\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 667,
    "cat": "Advanced Routing",
    "q": "Predict the Output #82:\napp.get('/82', (req, res) => res.json({ id: 82 }));",
    "opts": [
      "Returns a JSON object { id: 82 } when GET /82 is requested.",
      "Returns a string \"82\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 668,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #83: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "app.post doesn't support body parsing.",
      "The response must be JSON.",
      "db.find is always synchronous.",
      "No password validation or hashing is implemented, and the input isn't sanitized."
    ],
    "ans": 3,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 669,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #84: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "The response must be JSON.",
      "app.post doesn't support body parsing.",
      "db.find is always synchronous."
    ],
    "ans": 0,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 670,
    "cat": "Advanced Routing",
    "q": "Predict the Output #85:\napp.get('/85', (req, res) => res.json({ id: 85 }));",
    "opts": [
      "Returns an array.",
      "Returns a JSON object { id: 85 } when GET /85 is requested.",
      "Returns a string \"85\".",
      "Throws a 404 error."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 671,
    "cat": "Advanced Routing",
    "q": "Predict the Output #86:\napp.get('/86', (req, res) => res.json({ id: 86 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"86\".",
      "Returns a JSON object { id: 86 } when GET /86 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 672,
    "cat": "Advanced Routing",
    "q": "Predict the Output #87:\napp.get('/87', (req, res) => res.json({ id: 87 }));",
    "opts": [
      "Returns a JSON object { id: 87 } when GET /87 is requested.",
      "Returns an array.",
      "Returns a string \"87\".",
      "Throws a 404 error."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 673,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #88: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "The response must be JSON.",
      "db.find is always synchronous.",
      "app.post doesn't support body parsing."
    ],
    "ans": 0,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 674,
    "cat": "Advanced Routing",
    "q": "Predict the Output #89:\napp.get('/89', (req, res) => res.json({ id: 89 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"89\".",
      "Returns a JSON object { id: 89 } when GET /89 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 675,
    "cat": "Advanced Routing",
    "q": "Predict the Output #90:\napp.get('/90', (req, res) => res.json({ id: 90 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns a JSON object { id: 90 } when GET /90 is requested.",
      "Returns a string \"90\".",
      "Returns an array."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 676,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #91: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "The response must be JSON.",
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "db.find is always synchronous.",
      "app.post doesn't support body parsing."
    ],
    "ans": 1,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 677,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #92: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "db.find is always synchronous.",
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "The response must be JSON.",
      "app.post doesn't support body parsing."
    ],
    "ans": 1,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 678,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #93: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "db.find is always synchronous.",
      "The response must be JSON.",
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "app.post doesn't support body parsing."
    ],
    "ans": 2,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 679,
    "cat": "Advanced Routing",
    "q": "Predict the Output #94:\napp.get('/94', (req, res) => res.json({ id: 94 }));",
    "opts": [
      "Returns an array.",
      "Returns a string \"94\".",
      "Returns a JSON object { id: 94 } when GET /94 is requested.",
      "Throws a 404 error."
    ],
    "ans": 2,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 680,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #95: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "db.find is always synchronous.",
      "app.post doesn't support body parsing.",
      "The response must be JSON.",
      "No password validation or hashing is implemented, and the input isn't sanitized."
    ],
    "ans": 3,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 681,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #96: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "db.find is always synchronous.",
      "app.post doesn't support body parsing.",
      "The response must be JSON.",
      "No password validation or hashing is implemented, and the input isn't sanitized."
    ],
    "ans": 3,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 682,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #97: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "The response must be JSON.",
      "app.post doesn't support body parsing.",
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "db.find is always synchronous."
    ],
    "ans": 2,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 683,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #98: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "The response must be JSON.",
      "app.post doesn't support body parsing.",
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "db.find is always synchronous."
    ],
    "ans": 2,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 684,
    "cat": "Advanced Routing",
    "q": "Predict the Output #99:\napp.get('/99', (req, res) => res.json({ id: 99 }));",
    "opts": [
      "Returns a JSON object { id: 99 } when GET /99 is requested.",
      "Returns a string \"99\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 685,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #100: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "app.post doesn't support body parsing.",
      "The response must be JSON.",
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "db.find is always synchronous."
    ],
    "ans": 2,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 686,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #101: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "The response must be JSON.",
      "db.find is always synchronous.",
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "app.post doesn't support body parsing."
    ],
    "ans": 2,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 687,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #102: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "The response must be JSON.",
      "app.post doesn't support body parsing.",
      "db.find is always synchronous."
    ],
    "ans": 0,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 688,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #103: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "The response must be JSON.",
      "app.post doesn't support body parsing.",
      "db.find is always synchronous."
    ],
    "ans": 0,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 689,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #104: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "db.find is always synchronous.",
      "app.post doesn't support body parsing.",
      "The response must be JSON.",
      "No password validation or hashing is implemented, and the input isn't sanitized."
    ],
    "ans": 3,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 690,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #105: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "db.find is always synchronous.",
      "The response must be JSON.",
      "app.post doesn't support body parsing."
    ],
    "ans": 0,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 691,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #106: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "The response must be JSON.",
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "app.post doesn't support body parsing.",
      "db.find is always synchronous."
    ],
    "ans": 1,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 692,
    "cat": "Advanced Routing",
    "q": "Predict the Output #107:\napp.get('/107', (req, res) => res.json({ id: 107 }));",
    "opts": [
      "Returns a JSON object { id: 107 } when GET /107 is requested.",
      "Returns a string \"107\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 693,
    "cat": "Advanced Routing",
    "q": "Predict the Output #108:\napp.get('/108', (req, res) => res.json({ id: 108 }));",
    "opts": [
      "Returns a JSON object { id: 108 } when GET /108 is requested.",
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"108\"."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 694,
    "cat": "Advanced Routing",
    "q": "Predict the Output #109:\napp.get('/109', (req, res) => res.json({ id: 109 }));",
    "opts": [
      "Returns a JSON object { id: 109 } when GET /109 is requested.",
      "Returns a string \"109\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 695,
    "cat": "Advanced Routing",
    "q": "Predict the Output #110:\napp.get('/110', (req, res) => res.json({ id: 110 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"110\".",
      "Returns a JSON object { id: 110 } when GET /110 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 696,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #111: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "The response must be JSON.",
      "app.post doesn't support body parsing.",
      "db.find is always synchronous."
    ],
    "ans": 0,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 697,
    "cat": "Advanced Routing",
    "q": "Predict the Output #112:\napp.get('/112', (req, res) => res.json({ id: 112 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"112\".",
      "Returns a JSON object { id: 112 } when GET /112 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 698,
    "cat": "Advanced Routing",
    "q": "Predict the Output #113:\napp.get('/113', (req, res) => res.json({ id: 113 }));",
    "opts": [
      "Returns an array.",
      "Returns a string \"113\".",
      "Returns a JSON object { id: 113 } when GET /113 is requested.",
      "Throws a 404 error."
    ],
    "ans": 2,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 699,
    "cat": "Advanced Routing",
    "q": "Predict the Output #114:\napp.get('/114', (req, res) => res.json({ id: 114 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"114\".",
      "Returns a JSON object { id: 114 } when GET /114 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 700,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #115: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "The response must be JSON.",
      "db.find is always synchronous.",
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "app.post doesn't support body parsing."
    ],
    "ans": 2,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  }
];