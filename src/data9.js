export const DATA9 = [
  {
    "id": 701,
    "cat": "Advanced Routing",
    "q": "Predict the Output #116:\napp.get('/116', (req, res) => res.json({ id: 116 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"116\".",
      "Returns a JSON object { id: 116 } when GET /116 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 702,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #117: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 703,
    "cat": "Advanced Routing",
    "q": "Predict the Output #118:\napp.get('/118', (req, res) => res.json({ id: 118 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a JSON object { id: 118 } when GET /118 is requested.",
      "Returns a string \"118\"."
    ],
    "ans": 2,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 704,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #119: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 705,
    "cat": "Advanced Routing",
    "q": "Predict the Output #120:\napp.get('/120', (req, res) => res.json({ id: 120 }));",
    "opts": [
      "Returns a JSON object { id: 120 } when GET /120 is requested.",
      "Returns a string \"120\".",
      "Returns an array.",
      "Throws a 404 error."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 706,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #121: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 707,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #122: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 708,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #123: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 709,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #124: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 710,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #125: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 711,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #126: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 712,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #127: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 713,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #128: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 714,
    "cat": "Advanced Routing",
    "q": "Predict the Output #129:\napp.get('/129', (req, res) => res.json({ id: 129 }));",
    "opts": [
      "Returns a string \"129\".",
      "Returns a JSON object { id: 129 } when GET /129 is requested.",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 715,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #130: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 716,
    "cat": "Advanced Routing",
    "q": "Predict the Output #131:\napp.get('/131', (req, res) => res.json({ id: 131 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"131\".",
      "Returns a JSON object { id: 131 } when GET /131 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 717,
    "cat": "Advanced Routing",
    "q": "Predict the Output #132:\napp.get('/132', (req, res) => res.json({ id: 132 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a JSON object { id: 132 } when GET /132 is requested.",
      "Returns a string \"132\"."
    ],
    "ans": 2,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 718,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #133: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 719,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #134: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 720,
    "cat": "Advanced Routing",
    "q": "Predict the Output #135:\napp.get('/135', (req, res) => res.json({ id: 135 }));",
    "opts": [
      "Returns an array.",
      "Returns a JSON object { id: 135 } when GET /135 is requested.",
      "Throws a 404 error.",
      "Returns a string \"135\"."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 721,
    "cat": "Advanced Routing",
    "q": "Predict the Output #136:\napp.get('/136', (req, res) => res.json({ id: 136 }));",
    "opts": [
      "Returns an array.",
      "Returns a JSON object { id: 136 } when GET /136 is requested.",
      "Returns a string \"136\".",
      "Throws a 404 error."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 722,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #137: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 723,
    "cat": "Advanced Routing",
    "q": "Predict the Output #138:\napp.get('/138', (req, res) => res.json({ id: 138 }));",
    "opts": [
      "Returns an array.",
      "Returns a string \"138\".",
      "Returns a JSON object { id: 138 } when GET /138 is requested.",
      "Throws a 404 error."
    ],
    "ans": 2,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 724,
    "cat": "Advanced Routing",
    "q": "Predict the Output #139:\napp.get('/139', (req, res) => res.json({ id: 139 }));",
    "opts": [
      "Returns a JSON object { id: 139 } when GET /139 is requested.",
      "Returns an array.",
      "Returns a string \"139\".",
      "Throws a 404 error."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 725,
    "cat": "Advanced Routing",
    "q": "Predict the Output #140:\napp.get('/140', (req, res) => res.json({ id: 140 }));",
    "opts": [
      "Returns a string \"140\".",
      "Returns an array.",
      "Returns a JSON object { id: 140 } when GET /140 is requested.",
      "Throws a 404 error."
    ],
    "ans": 2,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 726,
    "cat": "Advanced Routing",
    "q": "Predict the Output #141:\napp.get('/141', (req, res) => res.json({ id: 141 }));",
    "opts": [
      "Returns a string \"141\".",
      "Returns an array.",
      "Returns a JSON object { id: 141 } when GET /141 is requested.",
      "Throws a 404 error."
    ],
    "ans": 2,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 727,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #142: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 728,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #143: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 729,
    "cat": "Advanced Routing",
    "q": "Predict the Output #144:\napp.get('/144', (req, res) => res.json({ id: 144 }));",
    "opts": [
      "Returns a JSON object { id: 144 } when GET /144 is requested.",
      "Returns a string \"144\".",
      "Returns an array.",
      "Throws a 404 error."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 730,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #145: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 731,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #146: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 732,
    "cat": "Advanced Routing",
    "q": "Predict the Output #147:\napp.get('/147', (req, res) => res.json({ id: 147 }));",
    "opts": [
      "Returns a JSON object { id: 147 } when GET /147 is requested.",
      "Returns a string \"147\".",
      "Returns an array.",
      "Throws a 404 error."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 733,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #148: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 734,
    "cat": "Advanced Routing",
    "q": "Predict the Output #149:\napp.get('/149', (req, res) => res.json({ id: 149 }));",
    "opts": [
      "Returns a JSON object { id: 149 } when GET /149 is requested.",
      "Returns a string \"149\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 735,
    "cat": "Advanced Routing",
    "q": "Predict the Output #150:\napp.get('/150', (req, res) => res.json({ id: 150 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"150\".",
      "Returns a JSON object { id: 150 } when GET /150 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 736,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #151: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 737,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #152: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 738,
    "cat": "Advanced Routing",
    "q": "Predict the Output #153:\napp.get('/153', (req, res) => res.json({ id: 153 }));",
    "opts": [
      "Returns a JSON object { id: 153 } when GET /153 is requested.",
      "Returns a string \"153\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 739,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #154: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 740,
    "cat": "Advanced Routing",
    "q": "Predict the Output #155:\napp.get('/155', (req, res) => res.json({ id: 155 }));",
    "opts": [
      "Returns an array.",
      "Returns a JSON object { id: 155 } when GET /155 is requested.",
      "Returns a string \"155\".",
      "Throws a 404 error."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 741,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #156: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 742,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #157: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 743,
    "cat": "Advanced Routing",
    "q": "Predict the Output #158:\napp.get('/158', (req, res) => res.json({ id: 158 }));",
    "opts": [
      "Returns a string \"158\".",
      "Returns a JSON object { id: 158 } when GET /158 is requested.",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 744,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #159: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 745,
    "cat": "Advanced Routing",
    "q": "Predict the Output #160:\napp.get('/160', (req, res) => res.json({ id: 160 }));",
    "opts": [
      "Returns a string \"160\".",
      "Returns a JSON object { id: 160 } when GET /160 is requested.",
      "Returns an array.",
      "Throws a 404 error."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 746,
    "cat": "Advanced Routing",
    "q": "Predict the Output #161:\napp.get('/161', (req, res) => res.json({ id: 161 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"161\".",
      "Returns a JSON object { id: 161 } when GET /161 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 747,
    "cat": "Advanced Routing",
    "q": "Predict the Output #162:\napp.get('/162', (req, res) => res.json({ id: 162 }));",
    "opts": [
      "Returns a string \"162\".",
      "Returns an array.",
      "Returns a JSON object { id: 162 } when GET /162 is requested.",
      "Throws a 404 error."
    ],
    "ans": 2,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 748,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #163: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 749,
    "cat": "Advanced Routing",
    "q": "Predict the Output #164:\napp.get('/164', (req, res) => res.json({ id: 164 }));",
    "opts": [
      "Returns a JSON object { id: 164 } when GET /164 is requested.",
      "Returns a string \"164\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 750,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #165: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 751,
    "cat": "Advanced Routing",
    "q": "Predict the Output #166:\napp.get('/166', (req, res) => res.json({ id: 166 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns a string \"166\".",
      "Returns a JSON object { id: 166 } when GET /166 is requested.",
      "Returns an array."
    ],
    "ans": 2,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 752,
    "cat": "Advanced Routing",
    "q": "Predict the Output #167:\napp.get('/167', (req, res) => res.json({ id: 167 }));",
    "opts": [
      "Returns an array.",
      "Returns a string \"167\".",
      "Throws a 404 error.",
      "Returns a JSON object { id: 167 } when GET /167 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 753,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #168: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 754,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #169: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 755,
    "cat": "Advanced Routing",
    "q": "Predict the Output #170:\napp.get('/170', (req, res) => res.json({ id: 170 }));",
    "opts": [
      "Returns a JSON object { id: 170 } when GET /170 is requested.",
      "Returns an array.",
      "Returns a string \"170\".",
      "Throws a 404 error."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 756,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #171: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 757,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #172: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 758,
    "cat": "Advanced Routing",
    "q": "Predict the Output #173:\napp.get('/173', (req, res) => res.json({ id: 173 }));",
    "opts": [
      "Returns a JSON object { id: 173 } when GET /173 is requested.",
      "Returns a string \"173\".",
      "Returns an array.",
      "Throws a 404 error."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 759,
    "cat": "Advanced Routing",
    "q": "Predict the Output #174:\napp.get('/174', (req, res) => res.json({ id: 174 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns a string \"174\".",
      "Returns an array.",
      "Returns a JSON object { id: 174 } when GET /174 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 760,
    "cat": "Advanced Routing",
    "q": "Predict the Output #175:\napp.get('/175', (req, res) => res.json({ id: 175 }));",
    "opts": [
      "Returns a JSON object { id: 175 } when GET /175 is requested.",
      "Returns a string \"175\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 761,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #176: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 762,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #177: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 763,
    "cat": "Advanced Routing",
    "q": "Predict the Output #178:\napp.get('/178', (req, res) => res.json({ id: 178 }));",
    "opts": [
      "Returns an array.",
      "Returns a JSON object { id: 178 } when GET /178 is requested.",
      "Returns a string \"178\".",
      "Throws a 404 error."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 764,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #179: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 765,
    "cat": "Advanced Routing",
    "q": "Predict the Output #180:\napp.get('/180', (req, res) => res.json({ id: 180 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns an array.",
      "Returns a JSON object { id: 180 } when GET /180 is requested.",
      "Returns a string \"180\"."
    ],
    "ans": 2,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 766,
    "cat": "Advanced Routing",
    "q": "Predict the Output #181:\napp.get('/181', (req, res) => res.json({ id: 181 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns an array.",
      "Returns a string \"181\".",
      "Returns a JSON object { id: 181 } when GET /181 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 767,
    "cat": "Advanced Routing",
    "q": "Predict the Output #182:\napp.get('/182', (req, res) => res.json({ id: 182 }));",
    "opts": [
      "Returns a JSON object { id: 182 } when GET /182 is requested.",
      "Returns a string \"182\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 768,
    "cat": "Advanced Routing",
    "q": "Predict the Output #183:\napp.get('/183', (req, res) => res.json({ id: 183 }));",
    "opts": [
      "Returns a JSON object { id: 183 } when GET /183 is requested.",
      "Returns a string \"183\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 769,
    "cat": "Advanced Routing",
    "q": "Predict the Output #184:\napp.get('/184', (req, res) => res.json({ id: 184 }));",
    "opts": [
      "Returns a JSON object { id: 184 } when GET /184 is requested.",
      "Returns a string \"184\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 770,
    "cat": "Advanced Routing",
    "q": "Predict the Output #185:\napp.get('/185', (req, res) => res.json({ id: 185 }));",
    "opts": [
      "Returns a JSON object { id: 185 } when GET /185 is requested.",
      "Returns a string \"185\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 771,
    "cat": "Advanced Routing",
    "q": "Predict the Output #186:\napp.get('/186', (req, res) => res.json({ id: 186 }));",
    "opts": [
      "Returns a JSON object { id: 186 } when GET /186 is requested.",
      "Returns a string \"186\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 772,
    "cat": "Advanced Routing",
    "q": "Predict the Output #187:\napp.get('/187', (req, res) => res.json({ id: 187 }));",
    "opts": [
      "Returns a JSON object { id: 187 } when GET /187 is requested.",
      "Returns a string \"187\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 773,
    "cat": "Advanced Routing",
    "q": "Predict the Output #188:\napp.get('/188', (req, res) => res.json({ id: 188 }));",
    "opts": [
      "Returns a string \"188\".",
      "Returns a JSON object { id: 188 } when GET /188 is requested.",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 774,
    "cat": "Advanced Routing",
    "q": "Predict the Output #189:\napp.get('/189', (req, res) => res.json({ id: 189 }));",
    "opts": [
      "Returns a JSON object { id: 189 } when GET /189 is requested.",
      "Returns a string \"189\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 775,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #190: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 776,
    "cat": "Advanced Routing",
    "q": "Predict the Output #191:\napp.get('/191', (req, res) => res.json({ id: 191 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns an array.",
      "Returns a JSON object { id: 191 } when GET /191 is requested.",
      "Returns a string \"191\"."
    ],
    "ans": 2,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 777,
    "cat": "Advanced Routing",
    "q": "Predict the Output #192:\napp.get('/192', (req, res) => res.json({ id: 192 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns a string \"192\".",
      "Returns an array.",
      "Returns a JSON object { id: 192 } when GET /192 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 778,
    "cat": "Advanced Routing",
    "q": "Predict the Output #193:\napp.get('/193', (req, res) => res.json({ id: 193 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns a string \"193\".",
      "Returns an array.",
      "Returns a JSON object { id: 193 } when GET /193 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 779,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #194: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 780,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #195: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 781,
    "cat": "Advanced Routing",
    "q": "Predict the Output #196:\napp.get('/196', (req, res) => res.json({ id: 196 }));",
    "opts": [
      "Returns a JSON object { id: 196 } when GET /196 is requested.",
      "Returns a string \"196\".",
      "Returns an array.",
      "Throws a 404 error."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 782,
    "cat": "Advanced Routing",
    "q": "Predict the Output #197:\napp.get('/197', (req, res) => res.json({ id: 197 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"197\".",
      "Returns a JSON object { id: 197 } when GET /197 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 783,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #198: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 784,
    "cat": "Advanced Routing",
    "q": "Predict the Output #199:\napp.get('/199', (req, res) => res.json({ id: 199 }));",
    "opts": [
      "Returns a string \"199\".",
      "Returns a JSON object { id: 199 } when GET /199 is requested.",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 785,
    "cat": "Advanced Routing",
    "q": "Predict the Output #200:\napp.get('/200', (req, res) => res.json({ id: 200 }));",
    "opts": [
      "Returns an array.",
      "Returns a string \"200\".",
      "Returns a JSON object { id: 200 } when GET /200 is requested.",
      "Throws a 404 error."
    ],
    "ans": 2,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 786,
    "cat": "Advanced Routing",
    "q": "Predict the Output #201:\napp.get('/201', (req, res) => res.json({ id: 201 }));",
    "opts": [
      "Returns a JSON object { id: 201 } when GET /201 is requested.",
      "Returns a string \"201\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 787,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #202: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 788,
    "cat": "Advanced Routing",
    "q": "Predict the Output #203:\napp.get('/203', (req, res) => res.json({ id: 203 }));",
    "opts": [
      "Returns a JSON object { id: 203 } when GET /203 is requested.",
      "Returns a string \"203\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 789,
    "cat": "Advanced Routing",
    "q": "Predict the Output #204:\napp.get('/204', (req, res) => res.json({ id: 204 }));",
    "opts": [
      "Returns a JSON object { id: 204 } when GET /204 is requested.",
      "Returns a string \"204\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 790,
    "cat": "Advanced Routing",
    "q": "Predict the Output #205:\napp.get('/205', (req, res) => res.json({ id: 205 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"205\".",
      "Returns a JSON object { id: 205 } when GET /205 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 791,
    "cat": "Advanced Routing",
    "q": "Predict the Output #206:\napp.get('/206', (req, res) => res.json({ id: 206 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"206\".",
      "Returns a JSON object { id: 206 } when GET /206 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 792,
    "cat": "Advanced Routing",
    "q": "Predict the Output #207:\napp.get('/207', (req, res) => res.json({ id: 207 }));",
    "opts": [
      "Returns a JSON object { id: 207 } when GET /207 is requested.",
      "Returns a string \"207\".",
      "Throws a 404 error.",
      "Returns an array."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 793,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #208: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 794,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #209: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 795,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #210: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 796,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #211: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 797,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #212: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 798,
    "cat": "Advanced Routing",
    "q": "Predict the Output #213:\napp.get('/213', (req, res) => res.json({ id: 213 }));",
    "opts": [
      "Returns a string \"213\".",
      "Returns a JSON object { id: 213 } when GET /213 is requested.",
      "Returns an array.",
      "Throws a 404 error."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 799,
    "cat": "Advanced Routing",
    "q": "Predict the Output #214:\napp.get('/214', (req, res) => res.json({ id: 214 }));",
    "opts": [
      "Returns an array.",
      "Returns a JSON object { id: 214 } when GET /214 is requested.",
      "Returns a string \"214\".",
      "Throws a 404 error."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 800,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #215: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "db.find is always synchronous.",
      "The response must be JSON.",
      "app.post doesn't support body parsing."
    ],
    "ans": 0,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  }
];