export const DATA7 = [
  {
    "id": 501,
    "cat": "Middleware",
    "q": "Predict the Output:\napp.use((req, res, next) => {\n  setTimeout(() => next(new Error('Fail')), 5);\n});\napp.get('/', (req, res) => res.send('OK'));\napp.use((err, req, res, next) => res.send('Caught'));",
    "opts": [
      "Caught",
      "Hangs",
      "OK",
      "Crash / Unhandled Exception"
    ],
    "ans": 0,
    "exp": "The first middleware waits 5ms, then calls next(error). Express skips the route handler and hits the error middleware, sending 'Caught'."
  },
  {
    "id": 502,
    "cat": "Middleware",
    "q": "Predict the Output:\napp.use((req, res, next) => {\n  setTimeout(() => next(new Error('Fail')), 31);\n});\napp.get('/', (req, res) => res.send('OK'));\napp.use((err, req, res, next) => res.send('Caught'));",
    "opts": [
      "Caught",
      "OK",
      "Crash / Unhandled Exception",
      "Hangs"
    ],
    "ans": 0,
    "exp": "The first middleware waits 31ms, then calls next(error). Express skips the route handler and hits the error middleware, sending 'Caught'."
  },
  {
    "id": 503,
    "cat": "Middleware",
    "q": "Predict the Output:\napp.use((req, res, next) => {\n  setTimeout(() => next(new Error('Fail')), 16);\n});\napp.get('/', (req, res) => res.send('OK'));\napp.use((err, req, res, next) => res.send('Caught'));",
    "opts": [
      "Caught",
      "Crash / Unhandled Exception",
      "OK",
      "Hangs"
    ],
    "ans": 0,
    "exp": "The first middleware waits 16ms, then calls next(error). Express skips the route handler and hits the error middleware, sending 'Caught'."
  },
  {
    "id": 504,
    "cat": "Middleware",
    "q": "Predict the Output:\napp.use((req, res, next) => {\n  setTimeout(() => next(new Error('Fail')), 29);\n});\napp.get('/', (req, res) => res.send('OK'));\napp.use((err, req, res, next) => res.send('Caught'));",
    "opts": [
      "Hangs",
      "Crash / Unhandled Exception",
      "OK",
      "Caught"
    ],
    "ans": 3,
    "exp": "The first middleware waits 29ms, then calls next(error). Express skips the route handler and hits the error middleware, sending 'Caught'."
  },
  {
    "id": 505,
    "cat": "Middleware",
    "q": "Predict the Output:\napp.use((req, res, next) => {\n  setTimeout(() => next(), 41);\n});\napp.get('/', (req, res) => res.send('OK'));\napp.use((err, req, res, next) => res.send('Caught'));",
    "opts": [
      "OK",
      "Caught",
      "Crash / Unhandled Exception",
      "Hangs"
    ],
    "ans": 0,
    "exp": "The first middleware waits 41ms, then calls next(). The route handler executes, sending 'OK'. The error middleware is skipped."
  },
  {
    "id": 506,
    "cat": "Middleware",
    "q": "Predict the Output:\napp.use((req, res, next) => {\n  setTimeout(() => next(new Error('Fail')), 32);\n});\napp.get('/', (req, res) => res.send('OK'));\napp.use((err, req, res, next) => res.send('Caught'));",
    "opts": [
      "Caught",
      "OK",
      "Hangs",
      "Crash / Unhandled Exception"
    ],
    "ans": 0,
    "exp": "The first middleware waits 32ms, then calls next(error). Express skips the route handler and hits the error middleware, sending 'Caught'."
  },
  {
    "id": 507,
    "cat": "Middleware",
    "q": "Predict the Output:\napp.use((req, res, next) => {\n  setTimeout(() => next(new Error('Fail')), 14);\n});\napp.get('/', (req, res) => res.send('OK'));\napp.use((err, req, res, next) => res.send('Caught'));",
    "opts": [
      "Hangs",
      "Caught",
      "Crash / Unhandled Exception",
      "OK"
    ],
    "ans": 1,
    "exp": "The first middleware waits 14ms, then calls next(error). Express skips the route handler and hits the error middleware, sending 'Caught'."
  },
  {
    "id": 508,
    "cat": "Middleware",
    "q": "Predict the Output:\napp.use((req, res, next) => {\n  setTimeout(() => next(new Error('Fail')), 33);\n});\napp.get('/', (req, res) => res.send('OK'));\napp.use((err, req, res, next) => res.send('Caught'));",
    "opts": [
      "OK",
      "Caught",
      "Hangs",
      "Crash / Unhandled Exception"
    ],
    "ans": 1,
    "exp": "The first middleware waits 33ms, then calls next(error). Express skips the route handler and hits the error middleware, sending 'Caught'."
  },
  {
    "id": 509,
    "cat": "HTTP Security Headers",
    "q": "Scenario: A security audit tells you to implement the `Strict-Transport-Security` header. What specific attack or issue does this primarily mitigate?",
    "opts": [
      "Encrypts the session cookie payload automatically.",
      "Forces browsers to use HTTPS for subsequent requests.",
      "Prevents SQL injection attacks at the database level.",
      "Compresses the response to prevent bandwidth exhaustion DDoS."
    ],
    "ans": 1,
    "exp": "The `Strict-Transport-Security` header is a critical part of web security. Forces browsers to use HTTPS for subsequent requests."
  },
  {
    "id": 510,
    "cat": "HTTP Security Headers",
    "q": "Scenario: A security audit tells you to implement the `Content-Security-Policy` header. What specific attack or issue does this primarily mitigate?",
    "opts": [
      "Compresses the response to prevent bandwidth exhaustion DDoS.",
      "Mitigates XSS by declaring approved sources of content that the browser may load.",
      "Prevents SQL injection attacks at the database level.",
      "Encrypts the session cookie payload automatically."
    ],
    "ans": 1,
    "exp": "The `Content-Security-Policy` header is a critical part of web security. Mitigates XSS by declaring approved sources of content that the browser may load."
  },
  {
    "id": 511,
    "cat": "HTTP Security Headers",
    "q": "Scenario: A security audit tells you to implement the `X-Frame-Options` header. What specific attack or issue does this primarily mitigate?",
    "opts": [
      "Compresses the response to prevent bandwidth exhaustion DDoS.",
      "Encrypts the session cookie payload automatically.",
      "Prevents SQL injection attacks at the database level.",
      "Mitigates Clickjacking by preventing the page from being embedded in an iframe."
    ],
    "ans": 3,
    "exp": "The `X-Frame-Options` header is a critical part of web security. Mitigates Clickjacking by preventing the page from being embedded in an iframe."
  },
  {
    "id": 512,
    "cat": "HTTP Security Headers",
    "q": "Scenario: A security audit tells you to implement the `X-Content-Type-Options` header. What specific attack or issue does this primarily mitigate?",
    "opts": [
      "Prevents MIME-sniffing by forcing the browser to honor the declared Content-Type.",
      "Compresses the response to prevent bandwidth exhaustion DDoS.",
      "Prevents SQL injection attacks at the database level.",
      "Encrypts the session cookie payload automatically."
    ],
    "ans": 0,
    "exp": "The `X-Content-Type-Options` header is a critical part of web security. Prevents MIME-sniffing by forcing the browser to honor the declared Content-Type."
  },
  {
    "id": 513,
    "cat": "HTTP Security Headers",
    "q": "Scenario: A security audit tells you to implement the `Referrer-Policy` header. What specific attack or issue does this primarily mitigate?",
    "opts": [
      "Controls how much referrer information (sent via the Referer header) should be included with requests.",
      "Compresses the response to prevent bandwidth exhaustion DDoS.",
      "Prevents SQL injection attacks at the database level.",
      "Encrypts the session cookie payload automatically."
    ],
    "ans": 0,
    "exp": "The `Referrer-Policy` header is a critical part of web security. Controls how much referrer information (sent via the Referer header) should be included with requests."
  },
  {
    "id": 514,
    "cat": "HTTP Security Headers",
    "q": "Scenario: A security audit tells you to implement the `Permissions-Policy` header. What specific attack or issue does this primarily mitigate?",
    "opts": [
      "Allows site owners to control which browser features (camera, mic) can be used.",
      "Compresses the response to prevent bandwidth exhaustion DDoS.",
      "Prevents SQL injection attacks at the database level.",
      "Encrypts the session cookie payload automatically."
    ],
    "ans": 0,
    "exp": "The `Permissions-Policy` header is a critical part of web security. Allows site owners to control which browser features (camera, mic) can be used."
  },
  {
    "id": 515,
    "cat": "Mongoose ODM",
    "q": "In Mongoose, defining a schema path as `{ type: String }` means:",
    "opts": [
      "The field is entirely ignored during queries.",
      "Mongoose will cast incoming data to a native JavaScript String (or equivalent BSON type) before saving to MongoDB.",
      "Mongoose will create a new collection called 'String'.",
      "MongoDB will throw a fatal connection error if the data doesn't match perfectly."
    ],
    "ans": 1,
    "exp": "Mongoose handles type casting aggressively. If it can cast to String, it will. If not, it throws a CastError."
  },
  {
    "id": 516,
    "cat": "Mongoose ODM",
    "q": "In Mongoose, defining a schema path as `{ type: Number }` means:",
    "opts": [
      "The field is entirely ignored during queries.",
      "MongoDB will throw a fatal connection error if the data doesn't match perfectly.",
      "Mongoose will create a new collection called 'Number'.",
      "Mongoose will cast incoming data to a native JavaScript Number (or equivalent BSON type) before saving to MongoDB."
    ],
    "ans": 3,
    "exp": "Mongoose handles type casting aggressively. If it can cast to Number, it will. If not, it throws a CastError."
  },
  {
    "id": 517,
    "cat": "Mongoose ODM",
    "q": "In Mongoose, defining a schema path as `{ type: Date }` means:",
    "opts": [
      "Mongoose will cast incoming data to a native JavaScript Date (or equivalent BSON type) before saving to MongoDB.",
      "MongoDB will throw a fatal connection error if the data doesn't match perfectly.",
      "Mongoose will create a new collection called 'Date'.",
      "The field is entirely ignored during queries."
    ],
    "ans": 0,
    "exp": "Mongoose handles type casting aggressively. If it can cast to Date, it will. If not, it throws a CastError."
  },
  {
    "id": 518,
    "cat": "Mongoose ODM",
    "q": "In Mongoose, defining a schema path as `{ type: Buffer }` means:",
    "opts": [
      "Mongoose will create a new collection called 'Buffer'.",
      "Mongoose will cast incoming data to a native JavaScript Buffer (or equivalent BSON type) before saving to MongoDB.",
      "The field is entirely ignored during queries.",
      "MongoDB will throw a fatal connection error if the data doesn't match perfectly."
    ],
    "ans": 1,
    "exp": "Mongoose handles type casting aggressively. If it can cast to Buffer, it will. If not, it throws a CastError."
  },
  {
    "id": 519,
    "cat": "Mongoose ODM",
    "q": "In Mongoose, defining a schema path as `{ type: Boolean }` means:",
    "opts": [
      "The field is entirely ignored during queries.",
      "Mongoose will create a new collection called 'Boolean'.",
      "MongoDB will throw a fatal connection error if the data doesn't match perfectly.",
      "Mongoose will cast incoming data to a native JavaScript Boolean (or equivalent BSON type) before saving to MongoDB."
    ],
    "ans": 3,
    "exp": "Mongoose handles type casting aggressively. If it can cast to Boolean, it will. If not, it throws a CastError."
  },
  {
    "id": 520,
    "cat": "Mongoose ODM",
    "q": "In Mongoose, defining a schema path as `{ type: Mixed }` means:",
    "opts": [
      "Mongoose will cast incoming data to a native JavaScript Mixed (or equivalent BSON type) before saving to MongoDB.",
      "The field is entirely ignored during queries.",
      "MongoDB will throw a fatal connection error if the data doesn't match perfectly.",
      "Mongoose will create a new collection called 'Mixed'."
    ],
    "ans": 0,
    "exp": "Mongoose handles type casting aggressively. If it can cast to Mixed, it will. If not, it throws a CastError."
  },
  {
    "id": 521,
    "cat": "Mongoose ODM",
    "q": "In Mongoose, defining a schema path as `{ type: ObjectId }` means:",
    "opts": [
      "Mongoose will cast incoming data to a native JavaScript ObjectId (or equivalent BSON type) before saving to MongoDB.",
      "MongoDB will throw a fatal connection error if the data doesn't match perfectly.",
      "Mongoose will create a new collection called 'ObjectId'.",
      "The field is entirely ignored during queries."
    ],
    "ans": 0,
    "exp": "Mongoose handles type casting aggressively. If it can cast to ObjectId, it will. If not, it throws a CastError."
  },
  {
    "id": 522,
    "cat": "Mongoose ODM",
    "q": "In Mongoose, defining a schema path as `{ type: Array }` means:",
    "opts": [
      "The field is entirely ignored during queries.",
      "Mongoose will create a new collection called 'Array'.",
      "MongoDB will throw a fatal connection error if the data doesn't match perfectly.",
      "Mongoose will cast incoming data to a native JavaScript Array (or equivalent BSON type) before saving to MongoDB."
    ],
    "ans": 3,
    "exp": "Mongoose handles type casting aggressively. If it can cast to Array, it will. If not, it throws a CastError."
  },
  {
    "id": 523,
    "cat": "Mongoose ODM",
    "q": "In Mongoose, defining a schema path as `{ type: Decimal128 }` means:",
    "opts": [
      "The field is entirely ignored during queries.",
      "Mongoose will create a new collection called 'Decimal128'.",
      "MongoDB will throw a fatal connection error if the data doesn't match perfectly.",
      "Mongoose will cast incoming data to a native JavaScript Decimal128 (or equivalent BSON type) before saving to MongoDB."
    ],
    "ans": 3,
    "exp": "Mongoose handles type casting aggressively. If it can cast to Decimal128, it will. If not, it throws a CastError."
  },
  {
    "id": 524,
    "cat": "Mongoose ODM",
    "q": "In Mongoose, defining a schema path as `{ type: Map }` means:",
    "opts": [
      "The field is entirely ignored during queries.",
      "Mongoose will create a new collection called 'Map'.",
      "MongoDB will throw a fatal connection error if the data doesn't match perfectly.",
      "Mongoose will cast incoming data to a native JavaScript Map (or equivalent BSON type) before saving to MongoDB."
    ],
    "ans": 3,
    "exp": "Mongoose handles type casting aggressively. If it can cast to Map, it will. If not, it throws a CastError."
  },
  {
    "id": 525,
    "cat": "CAP Theorem",
    "q": "Scenario 1: A cluster experiences a network partition. Node A accepts a write, but Node B cannot be reached. Node B continues to serve old data to clients. Which property is being sacrificed?",
    "opts": [
      "Consistency (C)",
      "Partition Tolerance (P)",
      "Durability (D)",
      "Availability (A)"
    ],
    "ans": 0,
    "exp": "Because Node B returns old data while Node A has new data, Consistency is sacrificed in favor of Availability."
  },
  {
    "id": 526,
    "cat": "Session & Local Storage",
    "q": "Bug Hunt 1: A developer stores { token: \"abc\" } in localStorage. What happens when localStorage.setItem('auth', { token: \"abc\" }) is executed?",
    "opts": [
      "It stores the string '[object Object]', losing the actual token.",
      "It works perfectly and stores the JSON.",
      "Stores 'abc' automatically.",
      "Throws a security exception."
    ],
    "ans": 0,
    "exp": "localStorage only accepts strings. Passing an object results in its .toString() representation, which is '[object Object]'."
  },
  {
    "id": 527,
    "cat": "CAP Theorem",
    "q": "Scenario 2: A cluster experiences a network partition. Node A accepts a write, but Node B cannot be reached. Node B continues to serve old data to clients. Which property is being sacrificed?",
    "opts": [
      "Availability (A)",
      "Consistency (C)",
      "Partition Tolerance (P)",
      "Durability (D)"
    ],
    "ans": 1,
    "exp": "Because Node B returns old data while Node A has new data, Consistency is sacrificed in favor of Availability."
  },
  {
    "id": 528,
    "cat": "Session & Local Storage",
    "q": "Bug Hunt 2: A developer stores { token: \"abc\" } in localStorage. What happens when localStorage.setItem('auth', { token: \"abc\" }) is executed?",
    "opts": [
      "Throws a security exception.",
      "Stores 'abc' automatically.",
      "It works perfectly and stores the JSON.",
      "It stores the string '[object Object]', losing the actual token."
    ],
    "ans": 3,
    "exp": "localStorage only accepts strings. Passing an object results in its .toString() representation, which is '[object Object]'."
  },
  {
    "id": 529,
    "cat": "CAP Theorem",
    "q": "Scenario 3: A cluster experiences a network partition. Node A accepts a write, but Node B cannot be reached. Node B continues to serve old data to clients. Which property is being sacrificed?",
    "opts": [
      "Availability (A)",
      "Durability (D)",
      "Consistency (C)",
      "Partition Tolerance (P)"
    ],
    "ans": 2,
    "exp": "Because Node B returns old data while Node A has new data, Consistency is sacrificed in favor of Availability."
  },
  {
    "id": 530,
    "cat": "Session & Local Storage",
    "q": "Bug Hunt 3: A developer stores { token: \"abc\" } in localStorage. What happens when localStorage.setItem('auth', { token: \"abc\" }) is executed?",
    "opts": [
      "It works perfectly and stores the JSON.",
      "Stores 'abc' automatically.",
      "Throws a security exception.",
      "It stores the string '[object Object]', losing the actual token."
    ],
    "ans": 3,
    "exp": "localStorage only accepts strings. Passing an object results in its .toString() representation, which is '[object Object]'."
  },
  {
    "id": 531,
    "cat": "CAP Theorem",
    "q": "Scenario 4: A cluster experiences a network partition. Node A accepts a write, but Node B cannot be reached. Node B continues to serve old data to clients. Which property is being sacrificed?",
    "opts": [
      "Availability (A)",
      "Consistency (C)",
      "Durability (D)",
      "Partition Tolerance (P)"
    ],
    "ans": 1,
    "exp": "Because Node B returns old data while Node A has new data, Consistency is sacrificed in favor of Availability."
  },
  {
    "id": 532,
    "cat": "Session & Local Storage",
    "q": "Bug Hunt 4: A developer stores { token: \"abc\" } in localStorage. What happens when localStorage.setItem('auth', { token: \"abc\" }) is executed?",
    "opts": [
      "It stores the string '[object Object]', losing the actual token.",
      "It works perfectly and stores the JSON.",
      "Throws a security exception.",
      "Stores 'abc' automatically."
    ],
    "ans": 0,
    "exp": "localStorage only accepts strings. Passing an object results in its .toString() representation, which is '[object Object]'."
  },
  {
    "id": 533,
    "cat": "CAP Theorem",
    "q": "Scenario 5: A cluster experiences a network partition. Node A accepts a write, but Node B cannot be reached. Node B continues to serve old data to clients. Which property is being sacrificed?",
    "opts": [
      "Availability (A)",
      "Partition Tolerance (P)",
      "Consistency (C)",
      "Durability (D)"
    ],
    "ans": 2,
    "exp": "Because Node B returns old data while Node A has new data, Consistency is sacrificed in favor of Availability."
  },
  {
    "id": 534,
    "cat": "Session & Local Storage",
    "q": "Bug Hunt 5: A developer stores { token: \"abc\" } in localStorage. What happens when localStorage.setItem('auth', { token: \"abc\" }) is executed?",
    "opts": [
      "Stores 'abc' automatically.",
      "Throws a security exception.",
      "It works perfectly and stores the JSON.",
      "It stores the string '[object Object]', losing the actual token."
    ],
    "ans": 3,
    "exp": "localStorage only accepts strings. Passing an object results in its .toString() representation, which is '[object Object]'."
  },
  {
    "id": 535,
    "cat": "CAP Theorem",
    "q": "Scenario 6: A cluster experiences a network partition. Node A accepts a write, but Node B cannot be reached. Node B continues to serve old data to clients. Which property is being sacrificed?",
    "opts": [
      "Consistency (C)",
      "Partition Tolerance (P)",
      "Durability (D)",
      "Availability (A)"
    ],
    "ans": 0,
    "exp": "Because Node B returns old data while Node A has new data, Consistency is sacrificed in favor of Availability."
  },
  {
    "id": 536,
    "cat": "Session & Local Storage",
    "q": "Bug Hunt 6: A developer stores { token: \"abc\" } in localStorage. What happens when localStorage.setItem('auth', { token: \"abc\" }) is executed?",
    "opts": [
      "It works perfectly and stores the JSON.",
      "It stores the string '[object Object]', losing the actual token.",
      "Stores 'abc' automatically.",
      "Throws a security exception."
    ],
    "ans": 1,
    "exp": "localStorage only accepts strings. Passing an object results in its .toString() representation, which is '[object Object]'."
  },
  {
    "id": 537,
    "cat": "CAP Theorem",
    "q": "Scenario 7: A cluster experiences a network partition. Node A accepts a write, but Node B cannot be reached. Node B continues to serve old data to clients. Which property is being sacrificed?",
    "opts": [
      "Partition Tolerance (P)",
      "Availability (A)",
      "Consistency (C)",
      "Durability (D)"
    ],
    "ans": 2,
    "exp": "Because Node B returns old data while Node A has new data, Consistency is sacrificed in favor of Availability."
  },
  {
    "id": 538,
    "cat": "Session & Local Storage",
    "q": "Bug Hunt 7: A developer stores { token: \"abc\" } in localStorage. What happens when localStorage.setItem('auth', { token: \"abc\" }) is executed?",
    "opts": [
      "It stores the string '[object Object]', losing the actual token.",
      "It works perfectly and stores the JSON.",
      "Throws a security exception.",
      "Stores 'abc' automatically."
    ],
    "ans": 0,
    "exp": "localStorage only accepts strings. Passing an object results in its .toString() representation, which is '[object Object]'."
  },
  {
    "id": 539,
    "cat": "CAP Theorem",
    "q": "Scenario 8: A cluster experiences a network partition. Node A accepts a write, but Node B cannot be reached. Node B continues to serve old data to clients. Which property is being sacrificed?",
    "opts": [
      "Availability (A)",
      "Consistency (C)",
      "Partition Tolerance (P)",
      "Durability (D)"
    ],
    "ans": 1,
    "exp": "Because Node B returns old data while Node A has new data, Consistency is sacrificed in favor of Availability."
  },
  {
    "id": 540,
    "cat": "Session & Local Storage",
    "q": "Bug Hunt 8: A developer stores { token: \"abc\" } in localStorage. What happens when localStorage.setItem('auth', { token: \"abc\" }) is executed?",
    "opts": [
      "It stores the string '[object Object]', losing the actual token.",
      "Stores 'abc' automatically.",
      "Throws a security exception.",
      "It works perfectly and stores the JSON."
    ],
    "ans": 0,
    "exp": "localStorage only accepts strings. Passing an object results in its .toString() representation, which is '[object Object]'."
  },
  {
    "id": 541,
    "cat": "CAP Theorem",
    "q": "Scenario 9: A cluster experiences a network partition. Node A accepts a write, but Node B cannot be reached. Node B continues to serve old data to clients. Which property is being sacrificed?",
    "opts": [
      "Durability (D)",
      "Consistency (C)",
      "Availability (A)",
      "Partition Tolerance (P)"
    ],
    "ans": 1,
    "exp": "Because Node B returns old data while Node A has new data, Consistency is sacrificed in favor of Availability."
  },
  {
    "id": 542,
    "cat": "Session & Local Storage",
    "q": "Bug Hunt 9: A developer stores { token: \"abc\" } in localStorage. What happens when localStorage.setItem('auth', { token: \"abc\" }) is executed?",
    "opts": [
      "Stores 'abc' automatically.",
      "Throws a security exception.",
      "It works perfectly and stores the JSON.",
      "It stores the string '[object Object]', losing the actual token."
    ],
    "ans": 3,
    "exp": "localStorage only accepts strings. Passing an object results in its .toString() representation, which is '[object Object]'."
  },
  {
    "id": 543,
    "cat": "CAP Theorem",
    "q": "Scenario 10: A cluster experiences a network partition. Node A accepts a write, but Node B cannot be reached. Node B continues to serve old data to clients. Which property is being sacrificed?",
    "opts": [
      "Consistency (C)",
      "Availability (A)",
      "Partition Tolerance (P)",
      "Durability (D)"
    ],
    "ans": 0,
    "exp": "Because Node B returns old data while Node A has new data, Consistency is sacrificed in favor of Availability."
  },
  {
    "id": 544,
    "cat": "Session & Local Storage",
    "q": "Bug Hunt 10: A developer stores { token: \"abc\" } in localStorage. What happens when localStorage.setItem('auth', { token: \"abc\" }) is executed?",
    "opts": [
      "It stores the string '[object Object]', losing the actual token.",
      "It works perfectly and stores the JSON.",
      "Stores 'abc' automatically.",
      "Throws a security exception."
    ],
    "ans": 0,
    "exp": "localStorage only accepts strings. Passing an object results in its .toString() representation, which is '[object Object]'."
  },
  {
    "id": 545,
    "cat": "CAP Theorem",
    "q": "Scenario 11: A cluster experiences a network partition. Node A accepts a write, but Node B cannot be reached. Node B continues to serve old data to clients. Which property is being sacrificed?",
    "opts": [
      "Durability (D)",
      "Partition Tolerance (P)",
      "Availability (A)",
      "Consistency (C)"
    ],
    "ans": 3,
    "exp": "Because Node B returns old data while Node A has new data, Consistency is sacrificed in favor of Availability."
  },
  {
    "id": 546,
    "cat": "Session & Local Storage",
    "q": "Bug Hunt 11: A developer stores { token: \"abc\" } in localStorage. What happens when localStorage.setItem('auth', { token: \"abc\" }) is executed?",
    "opts": [
      "Stores 'abc' automatically.",
      "Throws a security exception.",
      "It works perfectly and stores the JSON.",
      "It stores the string '[object Object]', losing the actual token."
    ],
    "ans": 3,
    "exp": "localStorage only accepts strings. Passing an object results in its .toString() representation, which is '[object Object]'."
  },
  {
    "id": 547,
    "cat": "CAP Theorem",
    "q": "Scenario 12: A cluster experiences a network partition. Node A accepts a write, but Node B cannot be reached. Node B continues to serve old data to clients. Which property is being sacrificed?",
    "opts": [
      "Partition Tolerance (P)",
      "Availability (A)",
      "Consistency (C)",
      "Durability (D)"
    ],
    "ans": 2,
    "exp": "Because Node B returns old data while Node A has new data, Consistency is sacrificed in favor of Availability."
  },
  {
    "id": 548,
    "cat": "Session & Local Storage",
    "q": "Bug Hunt 12: A developer stores { token: \"abc\" } in localStorage. What happens when localStorage.setItem('auth', { token: \"abc\" }) is executed?",
    "opts": [
      "Stores 'abc' automatically.",
      "Throws a security exception.",
      "It works perfectly and stores the JSON.",
      "It stores the string '[object Object]', losing the actual token."
    ],
    "ans": 3,
    "exp": "localStorage only accepts strings. Passing an object results in its .toString() representation, which is '[object Object]'."
  },
  {
    "id": 549,
    "cat": "CAP Theorem",
    "q": "Scenario 13: A cluster experiences a network partition. Node A accepts a write, but Node B cannot be reached. Node B continues to serve old data to clients. Which property is being sacrificed?",
    "opts": [
      "Partition Tolerance (P)",
      "Durability (D)",
      "Availability (A)",
      "Consistency (C)"
    ],
    "ans": 3,
    "exp": "Because Node B returns old data while Node A has new data, Consistency is sacrificed in favor of Availability."
  },
  {
    "id": 550,
    "cat": "Session & Local Storage",
    "q": "Bug Hunt 13: A developer stores { token: \"abc\" } in localStorage. What happens when localStorage.setItem('auth', { token: \"abc\" }) is executed?",
    "opts": [
      "Stores 'abc' automatically.",
      "It stores the string '[object Object]', losing the actual token.",
      "It works perfectly and stores the JSON.",
      "Throws a security exception."
    ],
    "ans": 1,
    "exp": "localStorage only accepts strings. Passing an object results in its .toString() representation, which is '[object Object]'."
  },
  {
    "id": 551,
    "cat": "CAP Theorem",
    "q": "Scenario 14: A cluster experiences a network partition. Node A accepts a write, but Node B cannot be reached. Node B continues to serve old data to clients. Which property is being sacrificed?",
    "opts": [
      "Consistency (C)",
      "Durability (D)",
      "Availability (A)",
      "Partition Tolerance (P)"
    ],
    "ans": 0,
    "exp": "Because Node B returns old data while Node A has new data, Consistency is sacrificed in favor of Availability."
  },
  {
    "id": 552,
    "cat": "Session & Local Storage",
    "q": "Bug Hunt 14: A developer stores { token: \"abc\" } in localStorage. What happens when localStorage.setItem('auth', { token: \"abc\" }) is executed?",
    "opts": [
      "It stores the string '[object Object]', losing the actual token.",
      "Stores 'abc' automatically.",
      "It works perfectly and stores the JSON.",
      "Throws a security exception."
    ],
    "ans": 0,
    "exp": "localStorage only accepts strings. Passing an object results in its .toString() representation, which is '[object Object]'."
  },
  {
    "id": 553,
    "cat": "CAP Theorem",
    "q": "Scenario 15: A cluster experiences a network partition. Node A accepts a write, but Node B cannot be reached. Node B continues to serve old data to clients. Which property is being sacrificed?",
    "opts": [
      "Availability (A)",
      "Durability (D)",
      "Consistency (C)",
      "Partition Tolerance (P)"
    ],
    "ans": 2,
    "exp": "Because Node B returns old data while Node A has new data, Consistency is sacrificed in favor of Availability."
  },
  {
    "id": 554,
    "cat": "Session & Local Storage",
    "q": "Bug Hunt 15: A developer stores { token: \"abc\" } in localStorage. What happens when localStorage.setItem('auth', { token: \"abc\" }) is executed?",
    "opts": [
      "Stores 'abc' automatically.",
      "Throws a security exception.",
      "It works perfectly and stores the JSON.",
      "It stores the string '[object Object]', losing the actual token."
    ],
    "ans": 3,
    "exp": "localStorage only accepts strings. Passing an object results in its .toString() representation, which is '[object Object]'."
  },
  {
    "id": 555,
    "cat": "CAP Theorem",
    "q": "Scenario 16: A cluster experiences a network partition. Node A accepts a write, but Node B cannot be reached. Node B continues to serve old data to clients. Which property is being sacrificed?",
    "opts": [
      "Availability (A)",
      "Durability (D)",
      "Partition Tolerance (P)",
      "Consistency (C)"
    ],
    "ans": 3,
    "exp": "Because Node B returns old data while Node A has new data, Consistency is sacrificed in favor of Availability."
  },
  {
    "id": 556,
    "cat": "Session & Local Storage",
    "q": "Bug Hunt 16: A developer stores { token: \"abc\" } in localStorage. What happens when localStorage.setItem('auth', { token: \"abc\" }) is executed?",
    "opts": [
      "Throws a security exception.",
      "It works perfectly and stores the JSON.",
      "It stores the string '[object Object]', losing the actual token.",
      "Stores 'abc' automatically."
    ],
    "ans": 2,
    "exp": "localStorage only accepts strings. Passing an object results in its .toString() representation, which is '[object Object]'."
  },
  {
    "id": 557,
    "cat": "CAP Theorem",
    "q": "Scenario 17: A cluster experiences a network partition. Node A accepts a write, but Node B cannot be reached. Node B continues to serve old data to clients. Which property is being sacrificed?",
    "opts": [
      "Partition Tolerance (P)",
      "Availability (A)",
      "Durability (D)",
      "Consistency (C)"
    ],
    "ans": 3,
    "exp": "Because Node B returns old data while Node A has new data, Consistency is sacrificed in favor of Availability."
  },
  {
    "id": 558,
    "cat": "Session & Local Storage",
    "q": "Bug Hunt 17: A developer stores { token: \"abc\" } in localStorage. What happens when localStorage.setItem('auth', { token: \"abc\" }) is executed?",
    "opts": [
      "It stores the string '[object Object]', losing the actual token.",
      "It works perfectly and stores the JSON.",
      "Throws a security exception.",
      "Stores 'abc' automatically."
    ],
    "ans": 0,
    "exp": "localStorage only accepts strings. Passing an object results in its .toString() representation, which is '[object Object]'."
  },
  {
    "id": 559,
    "cat": "CAP Theorem",
    "q": "Scenario 18: A cluster experiences a network partition. Node A accepts a write, but Node B cannot be reached. Node B continues to serve old data to clients. Which property is being sacrificed?",
    "opts": [
      "Partition Tolerance (P)",
      "Availability (A)",
      "Consistency (C)",
      "Durability (D)"
    ],
    "ans": 2,
    "exp": "Because Node B returns old data while Node A has new data, Consistency is sacrificed in favor of Availability."
  },
  {
    "id": 560,
    "cat": "Session & Local Storage",
    "q": "Bug Hunt 18: A developer stores { token: \"abc\" } in localStorage. What happens when localStorage.setItem('auth', { token: \"abc\" }) is executed?",
    "opts": [
      "Stores 'abc' automatically.",
      "It stores the string '[object Object]', losing the actual token.",
      "It works perfectly and stores the JSON.",
      "Throws a security exception."
    ],
    "ans": 1,
    "exp": "localStorage only accepts strings. Passing an object results in its .toString() representation, which is '[object Object]'."
  },
  {
    "id": 561,
    "cat": "CAP Theorem",
    "q": "Scenario 19: A cluster experiences a network partition. Node A accepts a write, but Node B cannot be reached. Node B continues to serve old data to clients. Which property is being sacrificed?",
    "opts": [
      "Availability (A)",
      "Partition Tolerance (P)",
      "Durability (D)",
      "Consistency (C)"
    ],
    "ans": 3,
    "exp": "Because Node B returns old data while Node A has new data, Consistency is sacrificed in favor of Availability."
  },
  {
    "id": 562,
    "cat": "Session & Local Storage",
    "q": "Bug Hunt 19: A developer stores { token: \"abc\" } in localStorage. What happens when localStorage.setItem('auth', { token: \"abc\" }) is executed?",
    "opts": [
      "Throws a security exception.",
      "It works perfectly and stores the JSON.",
      "It stores the string '[object Object]', losing the actual token.",
      "Stores 'abc' automatically."
    ],
    "ans": 2,
    "exp": "localStorage only accepts strings. Passing an object results in its .toString() representation, which is '[object Object]'."
  },
  {
    "id": 563,
    "cat": "CAP Theorem",
    "q": "Scenario 20: A cluster experiences a network partition. Node A accepts a write, but Node B cannot be reached. Node B continues to serve old data to clients. Which property is being sacrificed?",
    "opts": [
      "Consistency (C)",
      "Availability (A)",
      "Partition Tolerance (P)",
      "Durability (D)"
    ],
    "ans": 0,
    "exp": "Because Node B returns old data while Node A has new data, Consistency is sacrificed in favor of Availability."
  },
  {
    "id": 564,
    "cat": "Session & Local Storage",
    "q": "Bug Hunt 20: A developer stores { token: \"abc\" } in localStorage. What happens when localStorage.setItem('auth', { token: \"abc\" }) is executed?",
    "opts": [
      "It works perfectly and stores the JSON.",
      "Throws a security exception.",
      "Stores 'abc' automatically.",
      "It stores the string '[object Object]', losing the actual token."
    ],
    "ans": 3,
    "exp": "localStorage only accepts strings. Passing an object results in its .toString() representation, which is '[object Object]'."
  },
  {
    "id": 565,
    "cat": "CAP Theorem",
    "q": "Scenario 21: A cluster experiences a network partition. Node A accepts a write, but Node B cannot be reached. Node B continues to serve old data to clients. Which property is being sacrificed?",
    "opts": [
      "Durability (D)",
      "Availability (A)",
      "Consistency (C)",
      "Partition Tolerance (P)"
    ],
    "ans": 2,
    "exp": "Because Node B returns old data while Node A has new data, Consistency is sacrificed in favor of Availability."
  },
  {
    "id": 566,
    "cat": "Session & Local Storage",
    "q": "Bug Hunt 21: A developer stores { token: \"abc\" } in localStorage. What happens when localStorage.setItem('auth', { token: \"abc\" }) is executed?",
    "opts": [
      "Throws a security exception.",
      "Stores 'abc' automatically.",
      "It works perfectly and stores the JSON.",
      "It stores the string '[object Object]', losing the actual token."
    ],
    "ans": 3,
    "exp": "localStorage only accepts strings. Passing an object results in its .toString() representation, which is '[object Object]'."
  },
  {
    "id": 567,
    "cat": "CAP Theorem",
    "q": "Scenario 22: A cluster experiences a network partition. Node A accepts a write, but Node B cannot be reached. Node B continues to serve old data to clients. Which property is being sacrificed?",
    "opts": [
      "Durability (D)",
      "Partition Tolerance (P)",
      "Availability (A)",
      "Consistency (C)"
    ],
    "ans": 3,
    "exp": "Because Node B returns old data while Node A has new data, Consistency is sacrificed in favor of Availability."
  },
  {
    "id": 568,
    "cat": "Session & Local Storage",
    "q": "Bug Hunt 22: A developer stores { token: \"abc\" } in localStorage. What happens when localStorage.setItem('auth', { token: \"abc\" }) is executed?",
    "opts": [
      "Throws a security exception.",
      "It works perfectly and stores the JSON.",
      "It stores the string '[object Object]', losing the actual token.",
      "Stores 'abc' automatically."
    ],
    "ans": 2,
    "exp": "localStorage only accepts strings. Passing an object results in its .toString() representation, which is '[object Object]'."
  },
  {
    "id": 569,
    "cat": "CAP Theorem",
    "q": "Scenario 23: A cluster experiences a network partition. Node A accepts a write, but Node B cannot be reached. Node B continues to serve old data to clients. Which property is being sacrificed?",
    "opts": [
      "Consistency (C)",
      "Availability (A)",
      "Partition Tolerance (P)",
      "Durability (D)"
    ],
    "ans": 0,
    "exp": "Because Node B returns old data while Node A has new data, Consistency is sacrificed in favor of Availability."
  },
  {
    "id": 570,
    "cat": "Session & Local Storage",
    "q": "Bug Hunt 23: A developer stores { token: \"abc\" } in localStorage. What happens when localStorage.setItem('auth', { token: \"abc\" }) is executed?",
    "opts": [
      "It works perfectly and stores the JSON.",
      "It stores the string '[object Object]', losing the actual token.",
      "Stores 'abc' automatically.",
      "Throws a security exception."
    ],
    "ans": 1,
    "exp": "localStorage only accepts strings. Passing an object results in its .toString() representation, which is '[object Object]'."
  },
  {
    "id": 571,
    "cat": "CAP Theorem",
    "q": "Scenario 24: A cluster experiences a network partition. Node A accepts a write, but Node B cannot be reached. Node B continues to serve old data to clients. Which property is being sacrificed?",
    "opts": [
      "Durability (D)",
      "Partition Tolerance (P)",
      "Availability (A)",
      "Consistency (C)"
    ],
    "ans": 3,
    "exp": "Because Node B returns old data while Node A has new data, Consistency is sacrificed in favor of Availability."
  },
  {
    "id": 572,
    "cat": "Session & Local Storage",
    "q": "Bug Hunt 24: A developer stores { token: \"abc\" } in localStorage. What happens when localStorage.setItem('auth', { token: \"abc\" }) is executed?",
    "opts": [
      "Stores 'abc' automatically.",
      "Throws a security exception.",
      "It works perfectly and stores the JSON.",
      "It stores the string '[object Object]', losing the actual token."
    ],
    "ans": 3,
    "exp": "localStorage only accepts strings. Passing an object results in its .toString() representation, which is '[object Object]'."
  },
  {
    "id": 573,
    "cat": "CAP Theorem",
    "q": "Scenario 25: A cluster experiences a network partition. Node A accepts a write, but Node B cannot be reached. Node B continues to serve old data to clients. Which property is being sacrificed?",
    "opts": [
      "Consistency (C)",
      "Availability (A)",
      "Partition Tolerance (P)",
      "Durability (D)"
    ],
    "ans": 0,
    "exp": "Because Node B returns old data while Node A has new data, Consistency is sacrificed in favor of Availability."
  },
  {
    "id": 574,
    "cat": "Session & Local Storage",
    "q": "Bug Hunt 25: A developer stores { token: \"abc\" } in localStorage. What happens when localStorage.setItem('auth', { token: \"abc\" }) is executed?",
    "opts": [
      "Stores 'abc' automatically.",
      "Throws a security exception.",
      "It stores the string '[object Object]', losing the actual token.",
      "It works perfectly and stores the JSON."
    ],
    "ans": 2,
    "exp": "localStorage only accepts strings. Passing an object results in its .toString() representation, which is '[object Object]'."
  },
  {
    "id": 575,
    "cat": "CAP Theorem",
    "q": "Scenario 26: A cluster experiences a network partition. Node A accepts a write, but Node B cannot be reached. Node B continues to serve old data to clients. Which property is being sacrificed?",
    "opts": [
      "Availability (A)",
      "Consistency (C)",
      "Durability (D)",
      "Partition Tolerance (P)"
    ],
    "ans": 1,
    "exp": "Because Node B returns old data while Node A has new data, Consistency is sacrificed in favor of Availability."
  },
  {
    "id": 576,
    "cat": "Session & Local Storage",
    "q": "Bug Hunt 26: A developer stores { token: \"abc\" } in localStorage. What happens when localStorage.setItem('auth', { token: \"abc\" }) is executed?",
    "opts": [
      "Throws a security exception.",
      "Stores 'abc' automatically.",
      "It works perfectly and stores the JSON.",
      "It stores the string '[object Object]', losing the actual token."
    ],
    "ans": 3,
    "exp": "localStorage only accepts strings. Passing an object results in its .toString() representation, which is '[object Object]'."
  },
  {
    "id": 577,
    "cat": "CAP Theorem",
    "q": "Scenario 27: A cluster experiences a network partition. Node A accepts a write, but Node B cannot be reached. Node B continues to serve old data to clients. Which property is being sacrificed?",
    "opts": [
      "Availability (A)",
      "Durability (D)",
      "Consistency (C)",
      "Partition Tolerance (P)"
    ],
    "ans": 2,
    "exp": "Because Node B returns old data while Node A has new data, Consistency is sacrificed in favor of Availability."
  },
  {
    "id": 578,
    "cat": "Session & Local Storage",
    "q": "Bug Hunt 27: A developer stores { token: \"abc\" } in localStorage. What happens when localStorage.setItem('auth', { token: \"abc\" }) is executed?",
    "opts": [
      "Stores 'abc' automatically.",
      "Throws a security exception.",
      "It works perfectly and stores the JSON.",
      "It stores the string '[object Object]', losing the actual token."
    ],
    "ans": 3,
    "exp": "localStorage only accepts strings. Passing an object results in its .toString() representation, which is '[object Object]'."
  },
  {
    "id": 579,
    "cat": "CAP Theorem",
    "q": "Scenario 28: A cluster experiences a network partition. Node A accepts a write, but Node B cannot be reached. Node B continues to serve old data to clients. Which property is being sacrificed?",
    "opts": [
      "Durability (D)",
      "Partition Tolerance (P)",
      "Consistency (C)",
      "Availability (A)"
    ],
    "ans": 2,
    "exp": "Because Node B returns old data while Node A has new data, Consistency is sacrificed in favor of Availability."
  },
  {
    "id": 580,
    "cat": "Session & Local Storage",
    "q": "Bug Hunt 28: A developer stores { token: \"abc\" } in localStorage. What happens when localStorage.setItem('auth', { token: \"abc\" }) is executed?",
    "opts": [
      "It works perfectly and stores the JSON.",
      "It stores the string '[object Object]', losing the actual token.",
      "Throws a security exception.",
      "Stores 'abc' automatically."
    ],
    "ans": 1,
    "exp": "localStorage only accepts strings. Passing an object results in its .toString() representation, which is '[object Object]'."
  },
  {
    "id": 581,
    "cat": "CAP Theorem",
    "q": "Scenario 29: A cluster experiences a network partition. Node A accepts a write, but Node B cannot be reached. Node B continues to serve old data to clients. Which property is being sacrificed?",
    "opts": [
      "Durability (D)",
      "Partition Tolerance (P)",
      "Availability (A)",
      "Consistency (C)"
    ],
    "ans": 3,
    "exp": "Because Node B returns old data while Node A has new data, Consistency is sacrificed in favor of Availability."
  },
  {
    "id": 582,
    "cat": "Session & Local Storage",
    "q": "Bug Hunt 29: A developer stores { token: \"abc\" } in localStorage. What happens when localStorage.setItem('auth', { token: \"abc\" }) is executed?",
    "opts": [
      "Stores 'abc' automatically.",
      "It stores the string '[object Object]', losing the actual token.",
      "Throws a security exception.",
      "It works perfectly and stores the JSON."
    ],
    "ans": 1,
    "exp": "localStorage only accepts strings. Passing an object results in its .toString() representation, which is '[object Object]'."
  },
  {
    "id": 583,
    "cat": "CAP Theorem",
    "q": "Scenario 30: A cluster experiences a network partition. Node A accepts a write, but Node B cannot be reached. Node B continues to serve old data to clients. Which property is being sacrificed?",
    "opts": [
      "Durability (D)",
      "Consistency (C)",
      "Availability (A)",
      "Partition Tolerance (P)"
    ],
    "ans": 1,
    "exp": "Because Node B returns old data while Node A has new data, Consistency is sacrificed in favor of Availability."
  },
  {
    "id": 584,
    "cat": "Session & Local Storage",
    "q": "Bug Hunt 30: A developer stores { token: \"abc\" } in localStorage. What happens when localStorage.setItem('auth', { token: \"abc\" }) is executed?",
    "opts": [
      "Throws a security exception.",
      "It works perfectly and stores the JSON.",
      "Stores 'abc' automatically.",
      "It stores the string '[object Object]', losing the actual token."
    ],
    "ans": 3,
    "exp": "localStorage only accepts strings. Passing an object results in its .toString() representation, which is '[object Object]'."
  },
  {
    "id": 585,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #0: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 586,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #1: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "db.find is always synchronous.",
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "app.post doesn't support body parsing.",
      "The response must be JSON."
    ],
    "ans": 1,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  },
  {
    "id": 587,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #2: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 588,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #3: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 589,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #4: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 590,
    "cat": "Advanced Routing",
    "q": "Predict the Output #5:\napp.get('/5', (req, res) => res.json({ id: 5 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns a JSON object { id: 5 } when GET /5 is requested.",
      "Returns an array.",
      "Returns a string \"5\"."
    ],
    "ans": 1,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 591,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #6: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 592,
    "cat": "Advanced Routing",
    "q": "Predict the Output #7:\napp.get('/7', (req, res) => res.json({ id: 7 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"7\".",
      "Returns a JSON object { id: 7 } when GET /7 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 593,
    "cat": "Advanced Routing",
    "q": "Predict the Output #8:\napp.get('/8', (req, res) => res.json({ id: 8 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns a string \"8\".",
      "Returns a JSON object { id: 8 } when GET /8 is requested.",
      "Returns an array."
    ],
    "ans": 2,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 594,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #9: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 595,
    "cat": "Advanced Routing",
    "q": "Predict the Output #10:\napp.get('/10', (req, res) => res.json({ id: 10 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"10\".",
      "Returns a JSON object { id: 10 } when GET /10 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 596,
    "cat": "Advanced Routing",
    "q": "Predict the Output #11:\napp.get('/11', (req, res) => res.json({ id: 11 }));",
    "opts": [
      "Throws a 404 error.",
      "Returns a string \"11\".",
      "Returns an array.",
      "Returns a JSON object { id: 11 } when GET /11 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 597,
    "cat": "Advanced Routing",
    "q": "Predict the Output #12:\napp.get('/12', (req, res) => res.json({ id: 12 }));",
    "opts": [
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"12\".",
      "Returns a JSON object { id: 12 } when GET /12 is requested."
    ],
    "ans": 3,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 598,
    "cat": "Advanced Routing",
    "q": "Predict the Output #13:\napp.get('/13', (req, res) => res.json({ id: 13 }));",
    "opts": [
      "Returns a JSON object { id: 13 } when GET /13 is requested.",
      "Returns an array.",
      "Throws a 404 error.",
      "Returns a string \"13\"."
    ],
    "ans": 0,
    "exp": "res.json() converts the object to a JSON string and sets the correct application/json Content-Type."
  },
  {
    "id": 599,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #14: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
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
    "id": 600,
    "cat": "Validation & Security",
    "q": "Code Snippet Analysis #15: \napp.post('/login', (req, res) => {\n  const user = db.find(u => u.username == req.body.user);\n  res.send('Done');\n});\nWhat is wrong here?",
    "opts": [
      "No password validation or hashing is implemented, and the input isn't sanitized.",
      "The response must be JSON.",
      "app.post doesn't support body parsing.",
      "db.find is always synchronous."
    ],
    "ans": 0,
    "exp": "This is a dummy scenario showing a lack of basic security practices."
  }
];