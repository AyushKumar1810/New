export const DATA10 = [
  {
    "id": 801,
    "cat": "Advanced Routing",
    "q": "Predict the Output #216:\napp.get('/216', (req, res) => res.json({ id: 216 }));",
    "opts": [
      "Returns a JSON object { id: 216 } when GET /216 is requested.",
      "Returns an array.",
      "Returns a string \"216\".",
      "Throws a 404 error."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 802,
    "cat": "Advanced Routing",
    "q": "Predict the Output #217:\napp.get('/217', (req, res) => res.json({ id: 217 }));",
    "opts": [
      "Returns a JSON object { id: 217 } when GET /217 is requested.",
      "Returns an array.",
      "Returns a string \"217\".",
      "Throws a 404 error."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 803,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #218: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 804,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #219: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 805,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #220: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 806,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #221: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 807,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #222: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 808,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #223: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 809,
    "cat": "Advanced Routing",
    "q": "Predict the Output #224:\napp.get('/224', (req, res) => res.json({ id: 224 }));",
    "opts": [
      "Returns an array.",
      "Returns a string \"224\".",
      "Throws a 404 error.",
      "Returns a JSON object { id: 224 } when GET /224 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 810,
    "cat": "Advanced Routing",
    "q": "Predict the Output #225:\napp.get('/225', (req, res) => res.json({ id: 225 }));",
    "opts": [
      "Returns a JSON object { id: 225 } when GET /225 is requested.",
      "Returns a string \"225\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 811,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #226: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 812,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #227: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 813,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #228: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 814,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #229: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 815,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #230: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 816,
    "cat": "Advanced Routing",
    "q": "Predict the Output #231:\napp.get('/231', (req, res) => res.json({ id: 231 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a JSON object { id: 231 } when GET /231 is requested.",
      "Returns a string \"231\"."
    ],
    "ans": 2,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 817,
    "cat": "Advanced Routing",
    "q": "Predict the Output #232:\napp.get('/232', (req, res) => res.json({ id: 232 }));",
    "opts": [
      "Returns an array.",
      "Returns a string \"232\".",
      "Returns a JSON object { id: 232 } when GET /232 is requested.",
      "Throws a 404 error."
    ],
    "ans": 2,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 818,
    "cat": "Advanced Routing",
    "q": "Predict the Output #233:\napp.get('/233', (req, res) => res.json({ id: 233 }));",
    "opts": [
      "Returns a JSON object { id: 233 } when GET /233 is requested.",
      "Throws a 404 error.",
      "Returns an array.",
      "Returns a string \"233\"."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 819,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #234: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 820,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #235: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 821,
    "cat": "Advanced Routing",
    "q": "Predict the Output #236:\napp.get('/236', (req, res) => res.json({ id: 236 }));",
    "opts": [
      "Returns a JSON object { id: 236 } when GET /236 is requested.",
      "Returns an array.",
      "Returns a string \"236\".",
      "Throws a 404 error."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 822,
    "cat": "Advanced Routing",
    "q": "Predict the Output #237:\napp.get('/237', (req, res) => res.json({ id: 237 }));",
    "opts": [
      "Returns a JSON object { id: 237 } when GET /237 is requested.",
      "Returns a string \"237\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 823,
    "cat": "Advanced Routing",
    "q": "Predict the Output #238:\napp.get('/238', (req, res) => res.json({ id: 238 }));",
    "opts": [
      "Returns a JSON object { id: 238 } when GET /238 is requested.",
      "Throws a 404 error.",
      "Returns an array.",
      "Returns a string \"238\"."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 824,
    "cat": "Advanced Routing",
    "q": "Predict the Output #239:\napp.get('/239', (req, res) => res.json({ id: 239 }));",
    "opts": [
      "Returns a string \"239\".",
      "Returns an array.",
      "Returns a JSON object { id: 239 } when GET /239 is requested.",
      "Throws a 404 error."
    ],
    "ans": 2,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 825,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #240: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "The response must be JSON.",
      "db.find is always synchronous.",
      "app.post doesn't support body parsing.",
      "No password validation or hashing is implemented, and the input isn't sanitized."
    ],
    "ans": 3,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 826,
    "cat": "Advanced Routing",
    "q": "Predict the Output #241:\napp.get('/241', (req, res) => res.json({ id: 241 }));",
    "opts": [
      "Returns a JSON object { id: 241 } when GET /241 is requested.",
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"241\"."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 827,
    "cat": "Advanced Routing",
    "q": "Predict the Output #242:\napp.get('/242', (req, res) => res.json({ id: 242 }));",
    "opts": [
      "Returns a JSON object { id: 242 } when GET /242 is requested.",
      "Returns a string \"242\".",
      "Returns an array.",
      "Throws a 404 error."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 828,
    "cat": "Advanced Routing",
    "q": "Predict the Output #243:\napp.get('/243', (req, res) => res.json({ id: 243 }));",
    "opts": [
      "Returns a JSON object { id: 243 } when GET /243 is requested.",
      "Returns a string \"243\".",
      "Returns an array.",
      "Throws a 404 error."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 829,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #244: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 830,
    "cat": "Advanced Routing",
    "q": "Predict the Output #245:\napp.get('/245', (req, res) => res.json({ id: 245 }));",
    "opts": [
      "Returns an array.",
      "Returns a JSON object { id: 245 } when GET /245 is requested.",
      "Returns a string \"245\".",
      "Throws a 404 error."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 831,
    "cat": "Advanced Routing",
    "q": "Predict the Output #246:\napp.get('/246', (req, res) => res.json({ id: 246 }));",
    "opts": [
      "Returns a string \"246\".",
      "Returns a JSON object { id: 246 } when GET /246 is requested.",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 832,
    "cat": "Advanced Routing",
    "q": "Predict the Output #247:\napp.get('/247', (req, res) => res.json({ id: 247 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns an array.",
      "Returns a JSON object { id: 247 } when GET /247 is requested.",
      "Returns a string \"247\"."
    ],
    "ans": 2,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 833,
    "cat": "Advanced Routing",
    "q": "Predict the Output #248:\napp.get('/248', (req, res) => res.json({ id: 248 }));",
    "opts": [
      "Returns a string \"248\".",
      "Returns a JSON object { id: 248 } when GET /248 is requested.",
      "Returns an array.",
      "Throws a 404 error."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 834,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #249: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 835,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #250: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "db.find is always synchronous.",
      "app.post doesn't support body parsing.",
      "The response must be JSON."
    ],
    "ans": 0,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 836,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #251: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 837,
    "cat": "Advanced Routing",
    "q": "Predict the Output #252:\napp.get('/252', (req, res) => res.json({ id: 252 }));",
    "opts": [
      "Returns a JSON object { id: 252 } when GET /252 is requested.",
      "Returns a string \"252\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 838,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #253: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 839,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #254: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 840,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #255: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 841,
    "cat": "Advanced Routing",
    "q": "Predict the Output #256:\napp.get('/256', (req, res) => res.json({ id: 256 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"256\".",
      "Returns a JSON object { id: 256 } when GET /256 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 842,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #257: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 843,
    "cat": "Advanced Routing",
    "q": "Predict the Output #258:\napp.get('/258', (req, res) => res.json({ id: 258 }));",
    "opts": [
      "Returns a JSON object { id: 258 } when GET /258 is requested.",
      "Returns a string \"258\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 844,
    "cat": "Advanced Routing",
    "q": "Predict the Output #259:\napp.get('/259', (req, res) => res.json({ id: 259 }));",
    "opts": [
      "Returns a string \"259\".",
      "Throws a 404 error.",
      "Returns a JSON object { id: 259 } when GET /259 is requested.",
      "Returns an array."
    ],
    "ans": 2,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 845,
    "cat": "Advanced Routing",
    "q": "Predict the Output #260:\napp.get('/260', (req, res) => res.json({ id: 260 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns a string \"260\".",
      "Returns a JSON object { id: 260 } when GET /260 is requested.",
      "Returns an array."
    ],
    "ans": 2,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 846,
    "cat": "Advanced Routing",
    "q": "Predict the Output #261:\napp.get('/261', (req, res) => res.json({ id: 261 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"261\".",
      "Returns a JSON object { id: 261 } when GET /261 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 847,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #262: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 848,
    "cat": "Advanced Routing",
    "q": "Predict the Output #263:\napp.get('/263', (req, res) => res.json({ id: 263 }));",
    "opts": [
      "Returns a JSON object { id: 263 } when GET /263 is requested.",
      "Returns a string \"263\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 849,
    "cat": "Advanced Routing",
    "q": "Predict the Output #264:\napp.get('/264', (req, res) => res.json({ id: 264 }));",
    "opts": [
      "Returns an array.",
      "Returns a JSON object { id: 264 } when GET /264 is requested.",
      "Returns a string \"264\".",
      "Throws a 404 error."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 850,
    "cat": "Advanced Routing",
    "q": "Predict the Output #265:\napp.get('/265', (req, res) => res.json({ id: 265 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"265\".",
      "Returns a JSON object { id: 265 } when GET /265 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 851,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #266: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 852,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #267: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 853,
    "cat": "Advanced Routing",
    "q": "Predict the Output #268:\napp.get('/268', (req, res) => res.json({ id: 268 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"268\".",
      "Returns a JSON object { id: 268 } when GET /268 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 854,
    "cat": "Advanced Routing",
    "q": "Predict the Output #269:\napp.get('/269', (req, res) => res.json({ id: 269 }));",
    "opts": [
      "Returns a JSON object { id: 269 } when GET /269 is requested.",
      "Throws a 404 error.",
      "Returns an array.",
      "Returns a string \"269\"."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 855,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #270: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 856,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #271: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 857,
    "cat": "Advanced Routing",
    "q": "Predict the Output #272:\napp.get('/272', (req, res) => res.json({ id: 272 }));",
    "opts": [
      "Returns a JSON object { id: 272 } when GET /272 is requested.",
      "Returns a string \"272\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 858,
    "cat": "Advanced Routing",
    "q": "Predict the Output #273:\napp.get('/273', (req, res) => res.json({ id: 273 }));",
    "opts": [
      "Returns a JSON object { id: 273 } when GET /273 is requested.",
      "Returns an array.",
      "Returns a string \"273\".",
      "Throws a 404 error."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 859,
    "cat": "Advanced Routing",
    "q": "Predict the Output #274:\napp.get('/274', (req, res) => res.json({ id: 274 }));",
    "opts": [
      "Returns a JSON object { id: 274 } when GET /274 is requested.",
      "Returns an array.",
      "Returns a string \"274\".",
      "Throws a 404 error."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 860,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #275: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 861,
    "cat": "Advanced Routing",
    "q": "Predict the Output #276:\napp.get('/276', (req, res) => res.json({ id: 276 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns a string \"276\".",
      "Returns a JSON object { id: 276 } when GET /276 is requested.",
      "Returns an array."
    ],
    "ans": 2,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 862,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #277: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 863,
    "cat": "Advanced Routing",
    "q": "Predict the Output #278:\napp.get('/278', (req, res) => res.json({ id: 278 }));",
    "opts": [
      "Returns a JSON object { id: 278 } when GET /278 is requested.",
      "Returns a string \"278\".",
      "Returns an array.",
      "Throws a 404 error."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 864,
    "cat": "Advanced Routing",
    "q": "Predict the Output #279:\napp.get('/279', (req, res) => res.json({ id: 279 }));",
    "opts": [
      "Returns a string \"279\".",
      "Returns a JSON object { id: 279 } when GET /279 is requested.",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 865,
    "cat": "Advanced Routing",
    "q": "Predict the Output #280:\napp.get('/280', (req, res) => res.json({ id: 280 }));",
    "opts": [
      "Returns a JSON object { id: 280 } when GET /280 is requested.",
      "Returns a string \"280\".",
      "Returns an array.",
      "Throws a 404 error."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 866,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #281: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 867,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #282: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 868,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #283: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 869,
    "cat": "Advanced Routing",
    "q": "Predict the Output #284:\napp.get('/284', (req, res) => res.json({ id: 284 }));",
    "opts": [
      "Returns a JSON object { id: 284 } when GET /284 is requested.",
      "Returns a string \"284\".",
      "Returns an array.",
      "Throws a 404 error."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 870,
    "cat": "Advanced Routing",
    "q": "Predict the Output #285:\napp.get('/285', (req, res) => res.json({ id: 285 }));",
    "opts": [
      "Returns a JSON object { id: 285 } when GET /285 is requested.",
      "Returns an array.",
      "Returns a string \"285\".",
      "Throws a 404 error."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 871,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #286: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 872,
    "cat": "Advanced Routing",
    "q": "Predict the Output #287:\napp.get('/287', (req, res) => res.json({ id: 287 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns a string \"287\".",
      "Returns a JSON object { id: 287 } when GET /287 is requested.",
      "Returns an array."
    ],
    "ans": 2,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 873,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #288: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "The response must be JSON.",
      "app.post doesn't support body parsing.",
      "db.find is always synchronous.",
      "No password validation or hashing is implemented, and the input isn't sanitized."
    ],
    "ans": 3,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 874,
    "cat": "Advanced Routing",
    "q": "Predict the Output #289:\napp.get('/289', (req, res) => res.json({ id: 289 }));",
    "opts": [
      "Returns a JSON object { id: 289 } when GET /289 is requested.",
      "Returns a string \"289\".",
      "Returns an array.",
      "Throws a 404 error."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 875,
    "cat": "Advanced Routing",
    "q": "Predict the Output #290:\napp.get('/290', (req, res) => res.json({ id: 290 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns an array.",
      "Returns a string \"290\".",
      "Returns a JSON object { id: 290 } when GET /290 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 876,
    "cat": "Advanced Routing",
    "q": "Predict the Output #291:\napp.get('/291', (req, res) => res.json({ id: 291 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"291\".",
      "Returns a JSON object { id: 291 } when GET /291 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 877,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #292: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 878,
    "cat": "Advanced Routing",
    "q": "Predict the Output #293:\napp.get('/293', (req, res) => res.json({ id: 293 }));",
    "opts": [
      "Returns a JSON object { id: 293 } when GET /293 is requested.",
      "Returns a string \"293\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 879,
    "cat": "Advanced Routing",
    "q": "Predict the Output #294:\napp.get('/294', (req, res) => res.json({ id: 294 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"294\".",
      "Returns a JSON object { id: 294 } when GET /294 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 880,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #295: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 881,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #296: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "db.find is always synchronous.",
      "app.post doesn't support body parsing.",
      "The response must be JSON."
    ],
    "ans": 0,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 882,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #297: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 883,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #298: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 884,
    "cat": "Advanced Routing",
    "q": "Predict the Output #299:\napp.get('/299', (req, res) => res.json({ id: 299 }));",
    "opts": [
      "Returns a JSON object { id: 299 } when GET /299 is requested.",
      "Throws a 404 error.",
      "Returns a string \"299\".",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 885,
    "cat": "Advanced Routing",
    "q": "Predict the Output #300:\napp.get('/300', (req, res) => res.json({ id: 300 }));",
    "opts": [
      "Returns a JSON object { id: 300 } when GET /300 is requested.",
      "Returns an array.",
      "Returns a string \"300\".",
      "Throws a 404 error."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 886,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #301: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "app.post doesn't support body parsing.",
      "db.find is always synchronous.",
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "The response must be JSON."
    ],
    "ans": 2,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 887,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #302: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 888,
    "cat": "Advanced Routing",
    "q": "Predict the Output #303:\napp.get('/303', (req, res) => res.json({ id: 303 }));",
    "opts": [
      "Returns a JSON object { id: 303 } when GET /303 is requested.",
      "Throws a 404 error.",
      "Returns an array.",
      "Returns a string \"303\"."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 889,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #304: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 890,
    "cat": "Advanced Routing",
    "q": "Predict the Output #305:\napp.get('/305', (req, res) => res.json({ id: 305 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns a string \"305\".",
      "Returns a JSON object { id: 305 } when GET /305 is requested.",
      "Returns an array."
    ],
    "ans": 2,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 891,
    "cat": "Advanced Routing",
    "q": "Predict the Output #306:\napp.get('/306', (req, res) => res.json({ id: 306 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns a string \"306\".",
      "Returns an array.",
      "Returns a JSON object { id: 306 } when GET /306 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 892,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #307: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 893,
    "cat": "Advanced Routing",
    "q": "Predict the Output #308:\napp.get('/308', (req, res) => res.json({ id: 308 }));",
    "opts": [
      "Returns a JSON object { id: 308 } when GET /308 is requested.",
      "Returns a string \"308\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 894,
    "cat": "Advanced Routing",
    "q": "Predict the Output #309:\napp.get('/309', (req, res) => res.json({ id: 309 }));",
    "opts": [
      "Returns a string \"309\".",
      "Returns a JSON object { id: 309 } when GET /309 is requested.",
      "Returns an array.",
      "Throws a 404 error."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 895,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #310: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 896,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #311: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 897,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #312: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 898,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #313: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 899,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #314: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 900,
    "cat": "Advanced Routing",
    "q": "Predict the Output #315:\napp.get('/315', (req, res) => res.json({ id: 315 }));",
    "opts": [
      "Returns an array.",
      "Returns a JSON object { id: 315 } when GET /315 is requested.",
      "Returns a string \"315\".",
      "Throws a 404 error."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  }
];