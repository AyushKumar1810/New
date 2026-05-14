export const DATA11 = [
  {
    "id": 901,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #316: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 902,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #317: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 903,
    "cat": "Advanced Routing",
    "q": "Predict the Output #318:\napp.get('/318', (req, res) => res.json({ id: 318 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns an array.",
      "Returns a string \"318\".",
      "Returns a JSON object { id: 318 } when GET /318 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 904,
    "cat": "Advanced Routing",
    "q": "Predict the Output #319:\napp.get('/319', (req, res) => res.json({ id: 319 }));",
    "opts": [
      "Returns a JSON object { id: 319 } when GET /319 is requested.",
      "Returns an array.",
      "Returns a string \"319\".",
      "Throws a 404 error."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 905,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #320: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 906,
    "cat": "Advanced Routing",
    "q": "Predict the Output #321:\napp.get('/321', (req, res) => res.json({ id: 321 }));",
    "opts": [
      "Returns an array.",
      "Returns a JSON object { id: 321 } when GET /321 is requested.",
      "Throws a 404 error.",
      "Returns a string \"321\"."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 907,
    "cat": "Advanced Routing",
    "q": "Predict the Output #322:\napp.get('/322', (req, res) => res.json({ id: 322 }));",
    "opts": [
      "Returns a string \"322\".",
      "Returns a JSON object { id: 322 } when GET /322 is requested.",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 908,
    "cat": "Advanced Routing",
    "q": "Predict the Output #323:\napp.get('/323', (req, res) => res.json({ id: 323 }));",
    "opts": [
      "Returns a JSON object { id: 323 } when GET /323 is requested.",
      "Returns a string \"323\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 909,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #324: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 910,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #325: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 911,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #326: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 912,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #327: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 913,
    "cat": "Advanced Routing",
    "q": "Predict the Output #328:\napp.get('/328', (req, res) => res.json({ id: 328 }));",
    "opts": [
      "Returns an array.",
      "Returns a JSON object { id: 328 } when GET /328 is requested.",
      "Returns a string \"328\".",
      "Throws a 404 error."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 914,
    "cat": "Advanced Routing",
    "q": "Predict the Output #329:\napp.get('/329', (req, res) => res.json({ id: 329 }));",
    "opts": [
      "Returns an array.",
      "Returns a JSON object { id: 329 } when GET /329 is requested.",
      "Returns a string \"329\".",
      "Throws a 404 error."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 915,
    "cat": "Advanced Routing",
    "q": "Predict the Output #330:\napp.get('/330', (req, res) => res.json({ id: 330 }));",
    "opts": [
      "Returns a JSON object { id: 330 } when GET /330 is requested.",
      "Returns a string \"330\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 916,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #331: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 917,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #332: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 918,
    "cat": "Advanced Routing",
    "q": "Predict the Output #333:\napp.get('/333', (req, res) => res.json({ id: 333 }));",
    "opts": [
      "Returns a JSON object { id: 333 } when GET /333 is requested.",
      "Returns a string \"333\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 919,
    "cat": "Advanced Routing",
    "q": "Predict the Output #334:\napp.get('/334', (req, res) => res.json({ id: 334 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"334\".",
      "Returns a JSON object { id: 334 } when GET /334 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 920,
    "cat": "Advanced Routing",
    "q": "Predict the Output #335:\napp.get('/335', (req, res) => res.json({ id: 335 }));",
    "opts": [
      "Returns an array.",
      "Returns a JSON object { id: 335 } when GET /335 is requested.",
      "Returns a string \"335\".",
      "Throws a 404 error."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 921,
    "cat": "Advanced Routing",
    "q": "Predict the Output #336:\napp.get('/336', (req, res) => res.json({ id: 336 }));",
    "opts": [
      "Returns a JSON object { id: 336 } when GET /336 is requested.",
      "Returns a string \"336\".",
      "Returns an array.",
      "Throws a 404 error."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 922,
    "cat": "Advanced Routing",
    "q": "Predict the Output #337:\napp.get('/337', (req, res) => res.json({ id: 337 }));",
    "opts": [
      "Returns a JSON object { id: 337 } when GET /337 is requested.",
      "Returns a string \"337\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 923,
    "cat": "Advanced Routing",
    "q": "Predict the Output #338:\napp.get('/338', (req, res) => res.json({ id: 338 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns a JSON object { id: 338 } when GET /338 is requested.",
      "Returns a string \"338\".",
      "Returns an array."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 924,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #339: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 925,
    "cat": "Advanced Routing",
    "q": "Predict the Output #340:\napp.get('/340', (req, res) => res.json({ id: 340 }));",
    "opts": [
      "Returns a string \"340\".",
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a JSON object { id: 340 } when GET /340 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 926,
    "cat": "Advanced Routing",
    "q": "Predict the Output #341:\napp.get('/341', (req, res) => res.json({ id: 341 }));",
    "opts": [
      "Returns a string \"341\".",
      "Returns a JSON object { id: 341 } when GET /341 is requested.",
      "Returns an array.",
      "Throws a 404 error."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 927,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #342: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 928,
    "cat": "Advanced Routing",
    "q": "Predict the Output #343:\napp.get('/343', (req, res) => res.json({ id: 343 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns a JSON object { id: 343 } when GET /343 is requested.",
      "Returns an array.",
      "Returns a string \"343\"."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 929,
    "cat": "Advanced Routing",
    "q": "Predict the Output #344:\napp.get('/344', (req, res) => res.json({ id: 344 }));",
    "opts": [
      "Returns a JSON object { id: 344 } when GET /344 is requested.",
      "Returns a string \"344\".",
      "Returns an array.",
      "Throws a 404 error."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 930,
    "cat": "Advanced Routing",
    "q": "Predict the Output #345:\napp.get('/345', (req, res) => res.json({ id: 345 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns a string \"345\".",
      "Returns an array.",
      "Returns a JSON object { id: 345 } when GET /345 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 931,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #346: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 932,
    "cat": "Advanced Routing",
    "q": "Predict the Output #347:\napp.get('/347', (req, res) => res.json({ id: 347 }));",
    "opts": [
      "Returns a string \"347\".",
      "Throws a 404 error.",
      "Returns an array.",
      "Returns a JSON object { id: 347 } when GET /347 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 933,
    "cat": "Advanced Routing",
    "q": "Predict the Output #348:\napp.get('/348', (req, res) => res.json({ id: 348 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns an array.",
      "Returns a JSON object { id: 348 } when GET /348 is requested.",
      "Returns a string \"348\"."
    ],
    "ans": 2,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 934,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #349: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 935,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #350: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 936,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #351: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 937,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #352: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 938,
    "cat": "Advanced Routing",
    "q": "Predict the Output #353:\napp.get('/353', (req, res) => res.json({ id: 353 }));",
    "opts": [
      "Returns an array.",
      "Returns a JSON object { id: 353 } when GET /353 is requested.",
      "Returns a string \"353\".",
      "Throws a 404 error."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 939,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #354: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 940,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #355: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 941,
    "cat": "Advanced Routing",
    "q": "Predict the Output #356:\napp.get('/356', (req, res) => res.json({ id: 356 }));",
    "opts": [
      "Returns a string \"356\".",
      "Returns a JSON object { id: 356 } when GET /356 is requested.",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 942,
    "cat": "Advanced Routing",
    "q": "Predict the Output #357:\napp.get('/357', (req, res) => res.json({ id: 357 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"357\".",
      "Returns a JSON object { id: 357 } when GET /357 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 943,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #358: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "db.find is always synchronous.",
      "The response must be JSON.",
      "app.post doesn't support body parsing.",
      "No password validation or hashing is implemented, and the input isn't sanitized."
    ],
    "ans": 3,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 944,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #359: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 945,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #360: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 946,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #361: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "app.post doesn't support body parsing.",
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "The response must be JSON.",
      "db.find is always synchronous."
    ],
    "ans": 1,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 947,
    "cat": "Advanced Routing",
    "q": "Predict the Output #362:\napp.get('/362', (req, res) => res.json({ id: 362 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns an array.",
      "Returns a string \"362\".",
      "Returns a JSON object { id: 362 } when GET /362 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 948,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #363: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 949,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #364: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 950,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #365: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 951,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #366: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 952,
    "cat": "Advanced Routing",
    "q": "Predict the Output #367:\napp.get('/367', (req, res) => res.json({ id: 367 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns a JSON object { id: 367 } when GET /367 is requested.",
      "Returns a string \"367\".",
      "Returns an array."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 953,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #368: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 954,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #369: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 955,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #370: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 956,
    "cat": "Advanced Routing",
    "q": "Predict the Output #371:\napp.get('/371', (req, res) => res.json({ id: 371 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"371\".",
      "Returns a JSON object { id: 371 } when GET /371 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 957,
    "cat": "Advanced Routing",
    "q": "Predict the Output #372:\napp.get('/372', (req, res) => res.json({ id: 372 }));",
    "opts": [
      "Returns a JSON object { id: 372 } when GET /372 is requested.",
      "Returns an array.",
      "Returns a string \"372\".",
      "Throws a 404 error."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 958,
    "cat": "Advanced Routing",
    "q": "Predict the Output #373:\napp.get('/373', (req, res) => res.json({ id: 373 }));",
    "opts": [
      "Returns a JSON object { id: 373 } when GET /373 is requested.",
      "Returns a string \"373\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 959,
    "cat": "Advanced Routing",
    "q": "Predict the Output #374:\napp.get('/374', (req, res) => res.json({ id: 374 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"374\".",
      "Returns a JSON object { id: 374 } when GET /374 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 960,
    "cat": "Advanced Routing",
    "q": "Predict the Output #375:\napp.get('/375', (req, res) => res.json({ id: 375 }));",
    "opts": [
      "Returns a JSON object { id: 375 } when GET /375 is requested.",
      "Returns a string \"375\".",
      "Returns an array.",
      "Throws a 404 error."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 961,
    "cat": "Advanced Routing",
    "q": "Predict the Output #376:\napp.get('/376', (req, res) => res.json({ id: 376 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"376\".",
      "Returns a JSON object { id: 376 } when GET /376 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 962,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #377: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 963,
    "cat": "Advanced Routing",
    "q": "Predict the Output #378:\napp.get('/378', (req, res) => res.json({ id: 378 }));",
    "opts": [
      "Returns a JSON object { id: 378 } when GET /378 is requested.",
      "Returns a string \"378\".",
      "Returns an array.",
      "Throws a 404 error."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 964,
    "cat": "Advanced Routing",
    "q": "Predict the Output #379:\napp.get('/379', (req, res) => res.json({ id: 379 }));",
    "opts": [
      "Returns a JSON object { id: 379 } when GET /379 is requested.",
      "Returns a string \"379\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 965,
    "cat": "Advanced Routing",
    "q": "Predict the Output #380:\napp.get('/380', (req, res) => res.json({ id: 380 }));",
    "opts": [
      "Returns a JSON object { id: 380 } when GET /380 is requested.",
      "Returns a string \"380\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 966,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #381: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 967,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #382: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 968,
    "cat": "Advanced Routing",
    "q": "Predict the Output #383:\napp.get('/383', (req, res) => res.json({ id: 383 }));",
    "opts": [
      "Returns a JSON object { id: 383 } when GET /383 is requested.",
      "Returns a string \"383\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 969,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #384: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 970,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #385: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 971,
    "cat": "Advanced Routing",
    "q": "Predict the Output #386:\napp.get('/386', (req, res) => res.json({ id: 386 }));",
    "opts": [
      "Returns a string \"386\".",
      "Returns a JSON object { id: 386 } when GET /386 is requested.",
      "Returns an array.",
      "Throws a 404 error."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 972,
    "cat": "Advanced Routing",
    "q": "Predict the Output #387:\napp.get('/387', (req, res) => res.json({ id: 387 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns a string \"387\".",
      "Returns a JSON object { id: 387 } when GET /387 is requested.",
      "Returns an array."
    ],
    "ans": 2,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 973,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #388: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 974,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #389: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 975,
    "cat": "Advanced Routing",
    "q": "Predict the Output #390:\napp.get('/390', (req, res) => res.json({ id: 390 }));",
    "opts": [
      "Returns a string \"390\".",
      "Returns a JSON object { id: 390 } when GET /390 is requested.",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 976,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #391: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 977,
    "cat": "Advanced Routing",
    "q": "Predict the Output #392:\napp.get('/392', (req, res) => res.json({ id: 392 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"392\".",
      "Returns a JSON object { id: 392 } when GET /392 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 978,
    "cat": "Advanced Routing",
    "q": "Predict the Output #393:\napp.get('/393', (req, res) => res.json({ id: 393 }));",
    "opts": [
      "Returns a JSON object { id: 393 } when GET /393 is requested.",
      "Returns a string \"393\".",
      "Returns an array.",
      "Throws a 404 error."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 979,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #394: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 980,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #395: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 981,
    "cat": "Advanced Routing",
    "q": "Predict the Output #396:\napp.get('/396', (req, res) => res.json({ id: 396 }));",
    "opts": [
      "Returns a JSON object { id: 396 } when GET /396 is requested.",
      "Returns a string \"396\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 982,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #397: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 983,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #398: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 984,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #399: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 985,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #400: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 986,
    "cat": "Advanced Routing",
    "q": "Predict the Output #401:\napp.get('/401', (req, res) => res.json({ id: 401 }));",
    "opts": [
      "Returns an array.",
      "Returns a JSON object { id: 401 } when GET /401 is requested.",
      "Returns a string \"401\".",
      "Throws a 404 error."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 987,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #402: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 988,
    "cat": "Advanced Routing",
    "q": "Predict the Output #403:\napp.get('/403', (req, res) => res.json({ id: 403 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns a string \"403\".",
      "Returns an array.",
      "Returns a JSON object { id: 403 } when GET /403 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 989,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #404: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 990,
    "cat": "Advanced Routing",
    "q": "Predict the Output #405:\napp.get('/405', (req, res) => res.json({ id: 405 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"405\".",
      "Returns a JSON object { id: 405 } when GET /405 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 991,
    "cat": "Advanced Routing",
    "q": "Predict the Output #406:\napp.get('/406', (req, res) => res.json({ id: 406 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns a string \"406\".",
      "Returns an array.",
      "Returns a JSON object { id: 406 } when GET /406 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 992,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #407: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 993,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #408: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 994,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #409: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 995,
    "cat": "Advanced Routing",
    "q": "Predict the Output #410:\napp.get('/410', (req, res) => res.json({ id: 410 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"410\".",
      "Returns a JSON object { id: 410 } when GET /410 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 996,
    "cat": "Advanced Routing",
    "q": "Predict the Output #411:\napp.get('/411', (req, res) => res.json({ id: 411 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"411\".",
      "Returns a JSON object { id: 411 } when GET /411 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 997,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #412: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 998,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #413: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "db.find is always synchronous.",
      "The response must be JSON.",
      "app.post doesn't support body parsing.",
      "No password validation or hashing is implemented, and the input isn't sanitized."
    ],
    "ans": 3,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 999,
    "cat": "Advanced Routing",
    "q": "Predict the Output #414:\napp.get('/414', (req, res) => res.json({ id: 414 }));",
    "opts": [
      "Returns an array.",
      "Returns a JSON object { id: 414 } when GET /414 is requested.",
      "Returns a string \"414\".",
      "Throws a 404 error."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 1000,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #415: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "app.post doesn't support body parsing.",
      "db.find is always synchronous.",
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "The response must be JSON."
    ],
    "ans": 2,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  }
];