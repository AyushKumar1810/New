export const DATA6 = [
  {
    "id": 401,
    "cat": "REST API Design",
    "q": "Scenario: Your Express API returns status code 200. What does this signify?",
    "opts": [
      "OK",
      "Created",
      "Accepted",
      "Server crashed"
    ],
    "ans": 0,
    "exp": "Standard response for successful HTTP requests."
  },
  {
    "id": 402,
    "cat": "REST API Design",
    "q": "Scenario: Your Express API returns status code 201. What does this signify?",
    "opts": [
      "Created",
      "Server crashed",
      "Accepted",
      "No Content"
    ],
    "ans": 0,
    "exp": "The request has been fulfilled, resulting in the creation of a new resource."
  },
  {
    "id": 403,
    "cat": "REST API Design",
    "q": "Scenario: Your Express API returns status code 202. What does this signify?",
    "opts": [
      "Moved Permanently",
      "No Content",
      "Server crashed",
      "Accepted"
    ],
    "ans": 3,
    "exp": "The request has been accepted for processing, but the processing has not been completed."
  },
  {
    "id": 404,
    "cat": "REST API Design",
    "q": "Scenario: Your Express API returns status code 204. What does this signify?",
    "opts": [
      "Server crashed",
      "Found",
      "Moved Permanently",
      "No Content"
    ],
    "ans": 3,
    "exp": "The server successfully processed the request and is not returning any content."
  },
  {
    "id": 405,
    "cat": "REST API Design",
    "q": "Scenario: Your Express API returns status code 301. What does this signify?",
    "opts": [
      "Server crashed",
      "Not Modified",
      "Found",
      "Moved Permanently"
    ],
    "ans": 3,
    "exp": "This and all future requests should be directed to the given URI."
  },
  {
    "id": 406,
    "cat": "REST API Design",
    "q": "Scenario: Your Express API returns status code 302. What does this signify?",
    "opts": [
      "Bad Request",
      "Server crashed",
      "Not Modified",
      "Found"
    ],
    "ans": 3,
    "exp": "Tells the client to look at (browse to) another URL."
  },
  {
    "id": 407,
    "cat": "REST API Design",
    "q": "Scenario: Your Express API returns status code 304. What does this signify?",
    "opts": [
      "Bad Request",
      "Not Modified",
      "Unauthorized",
      "Server crashed"
    ],
    "ans": 1,
    "exp": "Indicates that the resource has not been modified since the version specified by the request headers."
  },
  {
    "id": 408,
    "cat": "REST API Design",
    "q": "Scenario: Your Express API returns status code 400. What does this signify?",
    "opts": [
      "Forbidden",
      "Unauthorized",
      "Server crashed",
      "Bad Request"
    ],
    "ans": 3,
    "exp": "The server cannot or will not process the request due to an apparent client error."
  },
  {
    "id": 409,
    "cat": "REST API Design",
    "q": "Scenario: Your Express API returns status code 401. What does this signify?",
    "opts": [
      "Unauthorized",
      "Not Found",
      "Forbidden",
      "Server crashed"
    ],
    "ans": 0,
    "exp": "Similar to 403 Forbidden, but specifically for use when authentication is required and has failed."
  },
  {
    "id": 410,
    "cat": "REST API Design",
    "q": "Scenario: Your Express API returns status code 403. What does this signify?",
    "opts": [
      "Forbidden",
      "Method Not Allowed",
      "Not Found",
      "Server crashed"
    ],
    "ans": 0,
    "exp": "The request was valid, but the server is refusing action. The user might not have the necessary permissions."
  },
  {
    "id": 411,
    "cat": "REST API Design",
    "q": "Scenario: Your Express API returns status code 404. What does this signify?",
    "opts": [
      "Method Not Allowed",
      "Not Found",
      "Server crashed",
      "Conflict"
    ],
    "ans": 1,
    "exp": "The requested resource could not be found but may be available in the future."
  },
  {
    "id": 412,
    "cat": "REST API Design",
    "q": "Scenario: Your Express API returns status code 405. What does this signify?",
    "opts": [
      "Server crashed",
      "Method Not Allowed",
      "Conflict",
      "Unprocessable Entity"
    ],
    "ans": 1,
    "exp": "A request method is not supported for the requested resource."
  },
  {
    "id": 413,
    "cat": "REST API Design",
    "q": "Scenario: Your Express API returns status code 409. What does this signify?",
    "opts": [
      "Conflict",
      "Unprocessable Entity",
      "Too Many Requests",
      "Server crashed"
    ],
    "ans": 0,
    "exp": "Indicates that the request could not be processed because of conflict in the current state of the resource."
  },
  {
    "id": 414,
    "cat": "REST API Design",
    "q": "Scenario: Your Express API returns status code 422. What does this signify?",
    "opts": [
      "Too Many Requests",
      "Unprocessable Entity",
      "Internal Server Error",
      "Server crashed"
    ],
    "ans": 1,
    "exp": "The request was well-formed but was unable to be followed due to semantic errors."
  },
  {
    "id": 415,
    "cat": "REST API Design",
    "q": "Scenario: Your Express API returns status code 429. What does this signify?",
    "opts": [
      "Server crashed",
      "Too Many Requests",
      "Internal Server Error",
      "Bad Gateway"
    ],
    "ans": 1,
    "exp": "The user has sent too many requests in a given amount of time (rate limiting)."
  },
  {
    "id": 416,
    "cat": "REST API Design",
    "q": "Scenario: Your Express API returns status code 500. What does this signify?",
    "opts": [
      "Server crashed",
      "Service Unavailable",
      "Bad Gateway",
      "Internal Server Error"
    ],
    "ans": 3,
    "exp": "A generic error message, given when an unexpected condition was encountered."
  },
  {
    "id": 417,
    "cat": "REST API Design",
    "q": "Scenario: Your Express API returns status code 502. What does this signify?",
    "opts": [
      "Bad Gateway",
      "Service Unavailable",
      "Gateway Timeout",
      "Server crashed"
    ],
    "ans": 0,
    "exp": "The server was acting as a gateway or proxy and received an invalid response from the upstream server."
  },
  {
    "id": 418,
    "cat": "REST API Design",
    "q": "Scenario: Your Express API returns status code 503. What does this signify?",
    "opts": [
      "Server crashed",
      "OK",
      "Gateway Timeout",
      "Service Unavailable"
    ],
    "ans": 3,
    "exp": "The server cannot handle the request (because it is overloaded or down for maintenance)."
  },
  {
    "id": 419,
    "cat": "REST API Design",
    "q": "Scenario: Your Express API returns status code 504. What does this signify?",
    "opts": [
      "Gateway Timeout",
      "OK",
      "Created",
      "Server crashed"
    ],
    "ans": 0,
    "exp": "The server was acting as a gateway or proxy and did not receive a timely response."
  },
  {
    "id": 420,
    "cat": "Routing",
    "q": "What is the primary characteristic of the HTTP GET method in RESTful design?",
    "opts": [
      "Used to send large binary files",
      "Used exclusively for database administration",
      "Always encrypted and safe",
      "Safe and idempotent; retrieves data."
    ],
    "ans": 3,
    "exp": "The GET method has specific semantic rules in REST architectures."
  },
  {
    "id": 421,
    "cat": "Routing",
    "q": "What is the primary characteristic of the HTTP POST method in RESTful design?",
    "opts": [
      "Not safe, not idempotent; creates new resources.",
      "Always encrypted and safe",
      "Used to send large binary files",
      "Used exclusively for database administration"
    ],
    "ans": 0,
    "exp": "The POST method has specific semantic rules in REST architectures."
  },
  {
    "id": 422,
    "cat": "Routing",
    "q": "What is the primary characteristic of the HTTP PUT method in RESTful design?",
    "opts": [
      "Used to send large binary files",
      "Used exclusively for database administration",
      "Always encrypted and safe",
      "Idempotent; replaces the entire resource."
    ],
    "ans": 3,
    "exp": "The PUT method has specific semantic rules in REST architectures."
  },
  {
    "id": 423,
    "cat": "Routing",
    "q": "What is the primary characteristic of the HTTP PATCH method in RESTful design?",
    "opts": [
      "Always encrypted and safe",
      "Not strictly idempotent; partially updates a resource.",
      "Used exclusively for database administration",
      "Used to send large binary files"
    ],
    "ans": 1,
    "exp": "The PATCH method has specific semantic rules in REST architectures."
  },
  {
    "id": 424,
    "cat": "Routing",
    "q": "What is the primary characteristic of the HTTP DELETE method in RESTful design?",
    "opts": [
      "Used to send large binary files",
      "Used exclusively for database administration",
      "Always encrypted and safe",
      "Idempotent; removes a resource."
    ],
    "ans": 3,
    "exp": "The DELETE method has specific semantic rules in REST architectures."
  },
  {
    "id": 425,
    "cat": "Routing",
    "q": "What is the primary characteristic of the HTTP OPTIONS method in RESTful design?",
    "opts": [
      "Used exclusively for database administration",
      "Used to send large binary files",
      "Safe and idempotent; describes communication options (used in CORS preflight).",
      "Always encrypted and safe"
    ],
    "ans": 2,
    "exp": "The OPTIONS method has specific semantic rules in REST architectures."
  },
  {
    "id": 426,
    "cat": "Routing",
    "q": "What is the primary characteristic of the HTTP HEAD method in RESTful design?",
    "opts": [
      "Used to send large binary files",
      "Used exclusively for database administration",
      "Always encrypted and safe",
      "Safe and idempotent; asks for the response identical to a GET request, but without the response body."
    ],
    "ans": 3,
    "exp": "The HEAD method has specific semantic rules in REST architectures."
  },
  {
    "id": 427,
    "cat": "MongoDB CRUD",
    "q": "Snippet: db.collection.find({ field: { $eq: value } }). What does the $eq operator do?",
    "opts": [
      "Matches values that are equal to a specified value.",
      "Deletes the field from the document.",
      "Encrypts the field before querying.",
      "Creates a new index on the field."
    ],
    "ans": 0,
    "exp": "The $eq operator is a fundamental query selector in MongoDB: Matches values that are equal to a specified value."
  },
  {
    "id": 428,
    "cat": "Validation & Security",
    "q": "Find the Vulnerability: req.query.filter is directly passed to db.collection.find({ field: req.query.filter }). What happens if an attacker sends '?filter[$eq]=something'?",
    "opts": [
      "Throws a Type Error because $eq is reserved.",
      "Nothing, Express sanitizes this by default.",
      "SQL Injection. The database crashes.",
      "NoSQL Injection. The query becomes { field: { $eq: 'something' } }, potentially bypassing logic."
    ],
    "ans": 3,
    "exp": "Attackers can pass objects via query strings. Without sanitization (like express-mongo-sanitize), MongoDB processes $eq as a native operator."
  },
  {
    "id": 429,
    "cat": "MongoDB CRUD",
    "q": "Snippet: db.collection.find({ field: { $gt: value } }). What does the $gt operator do?",
    "opts": [
      "Matches values that are greater than a specified value.",
      "Deletes the field from the document.",
      "Encrypts the field before querying.",
      "Creates a new index on the field."
    ],
    "ans": 0,
    "exp": "The $gt operator is a fundamental query selector in MongoDB: Matches values that are greater than a specified value."
  },
  {
    "id": 430,
    "cat": "Validation & Security",
    "q": "Find the Vulnerability: req.query.filter is directly passed to db.collection.find({ field: req.query.filter }). What happens if an attacker sends '?filter[$gt]=something'?",
    "opts": [
      "Throws a Type Error because $gt is reserved.",
      "Nothing, Express sanitizes this by default.",
      "NoSQL Injection. The query becomes { field: { $gt: 'something' } }, potentially bypassing logic.",
      "SQL Injection. The database crashes."
    ],
    "ans": 2,
    "exp": "Attackers can pass objects via query strings. Without sanitization (like express-mongo-sanitize), MongoDB processes $gt as a native operator."
  },
  {
    "id": 431,
    "cat": "MongoDB CRUD",
    "q": "Snippet: db.collection.find({ field: { $gte: value } }). What does the $gte operator do?",
    "opts": [
      "Creates a new index on the field.",
      "Encrypts the field before querying.",
      "Matches values that are greater than or equal to a specified value.",
      "Deletes the field from the document."
    ],
    "ans": 2,
    "exp": "The $gte operator is a fundamental query selector in MongoDB: Matches values that are greater than or equal to a specified value."
  },
  {
    "id": 432,
    "cat": "Validation & Security",
    "q": "Find the Vulnerability: req.query.filter is directly passed to db.collection.find({ field: req.query.filter }). What happens if an attacker sends '?filter[$gte]=something'?",
    "opts": [
      "Throws a Type Error because $gte is reserved.",
      "SQL Injection. The database crashes.",
      "Nothing, Express sanitizes this by default.",
      "NoSQL Injection. The query becomes { field: { $gte: 'something' } }, potentially bypassing logic."
    ],
    "ans": 3,
    "exp": "Attackers can pass objects via query strings. Without sanitization (like express-mongo-sanitize), MongoDB processes $gte as a native operator."
  },
  {
    "id": 433,
    "cat": "MongoDB CRUD",
    "q": "Snippet: db.collection.find({ field: { $in: value } }). What does the $in operator do?",
    "opts": [
      "Creates a new index on the field.",
      "Matches any of the values specified in an array.",
      "Deletes the field from the document.",
      "Encrypts the field before querying."
    ],
    "ans": 1,
    "exp": "The $in operator is a fundamental query selector in MongoDB: Matches any of the values specified in an array."
  },
  {
    "id": 434,
    "cat": "Validation & Security",
    "q": "Find the Vulnerability: req.query.filter is directly passed to db.collection.find({ field: req.query.filter }). What happens if an attacker sends '?filter[$in]=something'?",
    "opts": [
      "NoSQL Injection. The query becomes { field: { $in: 'something' } }, potentially bypassing logic.",
      "SQL Injection. The database crashes.",
      "Nothing, Express sanitizes this by default.",
      "Throws a Type Error because $in is reserved."
    ],
    "ans": 0,
    "exp": "Attackers can pass objects via query strings. Without sanitization (like express-mongo-sanitize), MongoDB processes $in as a native operator."
  },
  {
    "id": 435,
    "cat": "MongoDB CRUD",
    "q": "Snippet: db.collection.find({ field: { $lt: value } }). What does the $lt operator do?",
    "opts": [
      "Creates a new index on the field.",
      "Matches values that are less than a specified value.",
      "Deletes the field from the document.",
      "Encrypts the field before querying."
    ],
    "ans": 1,
    "exp": "The $lt operator is a fundamental query selector in MongoDB: Matches values that are less than a specified value."
  },
  {
    "id": 436,
    "cat": "Validation & Security",
    "q": "Find the Vulnerability: req.query.filter is directly passed to db.collection.find({ field: req.query.filter }). What happens if an attacker sends '?filter[$lt]=something'?",
    "opts": [
      "NoSQL Injection. The query becomes { field: { $lt: 'something' } }, potentially bypassing logic.",
      "SQL Injection. The database crashes.",
      "Nothing, Express sanitizes this by default.",
      "Throws a Type Error because $lt is reserved."
    ],
    "ans": 0,
    "exp": "Attackers can pass objects via query strings. Without sanitization (like express-mongo-sanitize), MongoDB processes $lt as a native operator."
  },
  {
    "id": 437,
    "cat": "MongoDB CRUD",
    "q": "Snippet: db.collection.find({ field: { $lte: value } }). What does the $lte operator do?",
    "opts": [
      "Creates a new index on the field.",
      "Matches values that are less than or equal to a specified value.",
      "Encrypts the field before querying.",
      "Deletes the field from the document."
    ],
    "ans": 1,
    "exp": "The $lte operator is a fundamental query selector in MongoDB: Matches values that are less than or equal to a specified value."
  },
  {
    "id": 438,
    "cat": "Validation & Security",
    "q": "Find the Vulnerability: req.query.filter is directly passed to db.collection.find({ field: req.query.filter }). What happens if an attacker sends '?filter[$lte]=something'?",
    "opts": [
      "Nothing, Express sanitizes this by default.",
      "Throws a Type Error because $lte is reserved.",
      "NoSQL Injection. The query becomes { field: { $lte: 'something' } }, potentially bypassing logic.",
      "SQL Injection. The database crashes."
    ],
    "ans": 2,
    "exp": "Attackers can pass objects via query strings. Without sanitization (like express-mongo-sanitize), MongoDB processes $lte as a native operator."
  },
  {
    "id": 439,
    "cat": "MongoDB CRUD",
    "q": "Snippet: db.collection.find({ field: { $ne: value } }). What does the $ne operator do?",
    "opts": [
      "Creates a new index on the field.",
      "Deletes the field from the document.",
      "Matches all values that are not equal to a specified value.",
      "Encrypts the field before querying."
    ],
    "ans": 2,
    "exp": "The $ne operator is a fundamental query selector in MongoDB: Matches all values that are not equal to a specified value."
  },
  {
    "id": 440,
    "cat": "Validation & Security",
    "q": "Find the Vulnerability: req.query.filter is directly passed to db.collection.find({ field: req.query.filter }). What happens if an attacker sends '?filter[$ne]=something'?",
    "opts": [
      "SQL Injection. The database crashes.",
      "NoSQL Injection. The query becomes { field: { $ne: 'something' } }, potentially bypassing logic.",
      "Throws a Type Error because $ne is reserved.",
      "Nothing, Express sanitizes this by default."
    ],
    "ans": 1,
    "exp": "Attackers can pass objects via query strings. Without sanitization (like express-mongo-sanitize), MongoDB processes $ne as a native operator."
  },
  {
    "id": 441,
    "cat": "MongoDB CRUD",
    "q": "Snippet: db.collection.find({ field: { $nin: value } }). What does the $nin operator do?",
    "opts": [
      "Encrypts the field before querying.",
      "Creates a new index on the field.",
      "Deletes the field from the document.",
      "Matches none of the values specified in an array."
    ],
    "ans": 3,
    "exp": "The $nin operator is a fundamental query selector in MongoDB: Matches none of the values specified in an array."
  },
  {
    "id": 442,
    "cat": "Validation & Security",
    "q": "Find the Vulnerability: req.query.filter is directly passed to db.collection.find({ field: req.query.filter }). What happens if an attacker sends '?filter[$nin]=something'?",
    "opts": [
      "Nothing, Express sanitizes this by default.",
      "SQL Injection. The database crashes.",
      "Throws a Type Error because $nin is reserved.",
      "NoSQL Injection. The query becomes { field: { $nin: 'something' } }, potentially bypassing logic."
    ],
    "ans": 3,
    "exp": "Attackers can pass objects via query strings. Without sanitization (like express-mongo-sanitize), MongoDB processes $nin as a native operator."
  },
  {
    "id": 443,
    "cat": "MongoDB CRUD",
    "q": "Snippet: db.collection.find({ field: { $and: value } }). What does the $and operator do?",
    "opts": [
      "Encrypts the field before querying.",
      "Creates a new index on the field.",
      "Deletes the field from the document.",
      "Joins query clauses with a logical AND."
    ],
    "ans": 3,
    "exp": "The $and operator is a fundamental query selector in MongoDB: Joins query clauses with a logical AND."
  },
  {
    "id": 444,
    "cat": "Validation & Security",
    "q": "Find the Vulnerability: req.query.filter is directly passed to db.collection.find({ field: req.query.filter }). What happens if an attacker sends '?filter[$and]=something'?",
    "opts": [
      "SQL Injection. The database crashes.",
      "Throws a Type Error because $and is reserved.",
      "NoSQL Injection. The query becomes { field: { $and: 'something' } }, potentially bypassing logic.",
      "Nothing, Express sanitizes this by default."
    ],
    "ans": 2,
    "exp": "Attackers can pass objects via query strings. Without sanitization (like express-mongo-sanitize), MongoDB processes $and as a native operator."
  },
  {
    "id": 445,
    "cat": "MongoDB CRUD",
    "q": "Snippet: db.collection.find({ field: { $not: value } }). What does the $not operator do?",
    "opts": [
      "Inverts the effect of a query expression.",
      "Deletes the field from the document.",
      "Creates a new index on the field.",
      "Encrypts the field before querying."
    ],
    "ans": 0,
    "exp": "The $not operator is a fundamental query selector in MongoDB: Inverts the effect of a query expression."
  },
  {
    "id": 446,
    "cat": "Validation & Security",
    "q": "Find the Vulnerability: req.query.filter is directly passed to db.collection.find({ field: req.query.filter }). What happens if an attacker sends '?filter[$not]=something'?",
    "opts": [
      "NoSQL Injection. The query becomes { field: { $not: 'something' } }, potentially bypassing logic.",
      "Throws a Type Error because $not is reserved.",
      "SQL Injection. The database crashes.",
      "Nothing, Express sanitizes this by default."
    ],
    "ans": 0,
    "exp": "Attackers can pass objects via query strings. Without sanitization (like express-mongo-sanitize), MongoDB processes $not as a native operator."
  },
  {
    "id": 447,
    "cat": "MongoDB CRUD",
    "q": "Snippet: db.collection.find({ field: { $nor: value } }). What does the $nor operator do?",
    "opts": [
      "Creates a new index on the field.",
      "Deletes the field from the document.",
      "Encrypts the field before querying.",
      "Joins query clauses with a logical NOR."
    ],
    "ans": 3,
    "exp": "The $nor operator is a fundamental query selector in MongoDB: Joins query clauses with a logical NOR."
  },
  {
    "id": 448,
    "cat": "Validation & Security",
    "q": "Find the Vulnerability: req.query.filter is directly passed to db.collection.find({ field: req.query.filter }). What happens if an attacker sends '?filter[$nor]=something'?",
    "opts": [
      "SQL Injection. The database crashes.",
      "NoSQL Injection. The query becomes { field: { $nor: 'something' } }, potentially bypassing logic.",
      "Nothing, Express sanitizes this by default.",
      "Throws a Type Error because $nor is reserved."
    ],
    "ans": 1,
    "exp": "Attackers can pass objects via query strings. Without sanitization (like express-mongo-sanitize), MongoDB processes $nor as a native operator."
  },
  {
    "id": 449,
    "cat": "MongoDB CRUD",
    "q": "Snippet: db.collection.find({ field: { $or: value } }). What does the $or operator do?",
    "opts": [
      "Joins query clauses with a logical OR.",
      "Encrypts the field before querying.",
      "Creates a new index on the field.",
      "Deletes the field from the document."
    ],
    "ans": 0,
    "exp": "The $or operator is a fundamental query selector in MongoDB: Joins query clauses with a logical OR."
  },
  {
    "id": 450,
    "cat": "Validation & Security",
    "q": "Find the Vulnerability: req.query.filter is directly passed to db.collection.find({ field: req.query.filter }). What happens if an attacker sends '?filter[$or]=something'?",
    "opts": [
      "SQL Injection. The database crashes.",
      "Throws a Type Error because $or is reserved.",
      "Nothing, Express sanitizes this by default.",
      "NoSQL Injection. The query becomes { field: { $or: 'something' } }, potentially bypassing logic."
    ],
    "ans": 3,
    "exp": "Attackers can pass objects via query strings. Without sanitization (like express-mongo-sanitize), MongoDB processes $or as a native operator."
  },
  {
    "id": 451,
    "cat": "MongoDB CRUD",
    "q": "Snippet: db.collection.find({ field: { $exists: value } }). What does the $exists operator do?",
    "opts": [
      "Matches documents that have the specified field.",
      "Deletes the field from the document.",
      "Creates a new index on the field.",
      "Encrypts the field before querying."
    ],
    "ans": 0,
    "exp": "The $exists operator is a fundamental query selector in MongoDB: Matches documents that have the specified field."
  },
  {
    "id": 452,
    "cat": "Validation & Security",
    "q": "Find the Vulnerability: req.query.filter is directly passed to db.collection.find({ field: req.query.filter }). What happens if an attacker sends '?filter[$exists]=something'?",
    "opts": [
      "NoSQL Injection. The query becomes { field: { $exists: 'something' } }, potentially bypassing logic.",
      "SQL Injection. The database crashes.",
      "Throws a Type Error because $exists is reserved.",
      "Nothing, Express sanitizes this by default."
    ],
    "ans": 0,
    "exp": "Attackers can pass objects via query strings. Without sanitization (like express-mongo-sanitize), MongoDB processes $exists as a native operator."
  },
  {
    "id": 453,
    "cat": "MongoDB CRUD",
    "q": "Snippet: db.collection.find({ field: { $type: value } }). What does the $type operator do?",
    "opts": [
      "Deletes the field from the document.",
      "Encrypts the field before querying.",
      "Selects documents if a field is of the specified type.",
      "Creates a new index on the field."
    ],
    "ans": 2,
    "exp": "The $type operator is a fundamental query selector in MongoDB: Selects documents if a field is of the specified type."
  },
  {
    "id": 454,
    "cat": "Validation & Security",
    "q": "Find the Vulnerability: req.query.filter is directly passed to db.collection.find({ field: req.query.filter }). What happens if an attacker sends '?filter[$type]=something'?",
    "opts": [
      "NoSQL Injection. The query becomes { field: { $type: 'something' } }, potentially bypassing logic.",
      "SQL Injection. The database crashes.",
      "Throws a Type Error because $type is reserved.",
      "Nothing, Express sanitizes this by default."
    ],
    "ans": 0,
    "exp": "Attackers can pass objects via query strings. Without sanitization (like express-mongo-sanitize), MongoDB processes $type as a native operator."
  },
  {
    "id": 455,
    "cat": "MongoDB CRUD",
    "q": "Snippet: db.collection.find({ field: { $expr: value } }). What does the $expr operator do?",
    "opts": [
      "Allows use of aggregation expressions within the query language.",
      "Deletes the field from the document.",
      "Creates a new index on the field.",
      "Encrypts the field before querying."
    ],
    "ans": 0,
    "exp": "The $expr operator is a fundamental query selector in MongoDB: Allows use of aggregation expressions within the query language."
  },
  {
    "id": 456,
    "cat": "Validation & Security",
    "q": "Find the Vulnerability: req.query.filter is directly passed to db.collection.find({ field: req.query.filter }). What happens if an attacker sends '?filter[$expr]=something'?",
    "opts": [
      "NoSQL Injection. The query becomes { field: { $expr: 'something' } }, potentially bypassing logic.",
      "SQL Injection. The database crashes.",
      "Nothing, Express sanitizes this by default.",
      "Throws a Type Error because $expr is reserved."
    ],
    "ans": 0,
    "exp": "Attackers can pass objects via query strings. Without sanitization (like express-mongo-sanitize), MongoDB processes $expr as a native operator."
  },
  {
    "id": 457,
    "cat": "MongoDB CRUD",
    "q": "Snippet: db.collection.find({ field: { $mod: value } }). What does the $mod operator do?",
    "opts": [
      "Encrypts the field before querying.",
      "Creates a new index on the field.",
      "Deletes the field from the document.",
      "Performs a modulo operation on the value of a field."
    ],
    "ans": 3,
    "exp": "The $mod operator is a fundamental query selector in MongoDB: Performs a modulo operation on the value of a field."
  },
  {
    "id": 458,
    "cat": "Validation & Security",
    "q": "Find the Vulnerability: req.query.filter is directly passed to db.collection.find({ field: req.query.filter }). What happens if an attacker sends '?filter[$mod]=something'?",
    "opts": [
      "Throws a Type Error because $mod is reserved.",
      "SQL Injection. The database crashes.",
      "Nothing, Express sanitizes this by default.",
      "NoSQL Injection. The query becomes { field: { $mod: 'something' } }, potentially bypassing logic."
    ],
    "ans": 3,
    "exp": "Attackers can pass objects via query strings. Without sanitization (like express-mongo-sanitize), MongoDB processes $mod as a native operator."
  },
  {
    "id": 459,
    "cat": "MongoDB CRUD",
    "q": "Snippet: db.collection.find({ field: { $regex: value } }). What does the $regex operator do?",
    "opts": [
      "Selects documents where values match a specified regular expression.",
      "Deletes the field from the document.",
      "Creates a new index on the field.",
      "Encrypts the field before querying."
    ],
    "ans": 0,
    "exp": "The $regex operator is a fundamental query selector in MongoDB: Selects documents where values match a specified regular expression."
  },
  {
    "id": 460,
    "cat": "Validation & Security",
    "q": "Find the Vulnerability: req.query.filter is directly passed to db.collection.find({ field: req.query.filter }). What happens if an attacker sends '?filter[$regex]=something'?",
    "opts": [
      "NoSQL Injection. The query becomes { field: { $regex: 'something' } }, potentially bypassing logic.",
      "Throws a Type Error because $regex is reserved.",
      "SQL Injection. The database crashes.",
      "Nothing, Express sanitizes this by default."
    ],
    "ans": 0,
    "exp": "Attackers can pass objects via query strings. Without sanitization (like express-mongo-sanitize), MongoDB processes $regex as a native operator."
  },
  {
    "id": 461,
    "cat": "MongoDB CRUD",
    "q": "Snippet: db.collection.find({ field: { $text: value } }). What does the $text operator do?",
    "opts": [
      "Creates a new index on the field.",
      "Encrypts the field before querying.",
      "Deletes the field from the document.",
      "Performs text search."
    ],
    "ans": 3,
    "exp": "The $text operator is a fundamental query selector in MongoDB: Performs text search."
  },
  {
    "id": 462,
    "cat": "Validation & Security",
    "q": "Find the Vulnerability: req.query.filter is directly passed to db.collection.find({ field: req.query.filter }). What happens if an attacker sends '?filter[$text]=something'?",
    "opts": [
      "Throws a Type Error because $text is reserved.",
      "NoSQL Injection. The query becomes { field: { $text: 'something' } }, potentially bypassing logic.",
      "SQL Injection. The database crashes.",
      "Nothing, Express sanitizes this by default."
    ],
    "ans": 1,
    "exp": "Attackers can pass objects via query strings. Without sanitization (like express-mongo-sanitize), MongoDB processes $text as a native operator."
  },
  {
    "id": 463,
    "cat": "MongoDB CRUD",
    "q": "Snippet: db.collection.find({ field: { $all: value } }). What does the $all operator do?",
    "opts": [
      "Matches arrays that contain all elements specified in the query.",
      "Deletes the field from the document.",
      "Creates a new index on the field.",
      "Encrypts the field before querying."
    ],
    "ans": 0,
    "exp": "The $all operator is a fundamental query selector in MongoDB: Matches arrays that contain all elements specified in the query."
  },
  {
    "id": 464,
    "cat": "Validation & Security",
    "q": "Find the Vulnerability: req.query.filter is directly passed to db.collection.find({ field: req.query.filter }). What happens if an attacker sends '?filter[$all]=something'?",
    "opts": [
      "Nothing, Express sanitizes this by default.",
      "Throws a Type Error because $all is reserved.",
      "SQL Injection. The database crashes.",
      "NoSQL Injection. The query becomes { field: { $all: 'something' } }, potentially bypassing logic."
    ],
    "ans": 3,
    "exp": "Attackers can pass objects via query strings. Without sanitization (like express-mongo-sanitize), MongoDB processes $all as a native operator."
  },
  {
    "id": 465,
    "cat": "MongoDB CRUD",
    "q": "Snippet: db.collection.find({ field: { $elemMatch: value } }). What does the $elemMatch operator do?",
    "opts": [
      "Encrypts the field before querying.",
      "Selects documents if element in the array field matches all the specified $elemMatch conditions.",
      "Deletes the field from the document.",
      "Creates a new index on the field."
    ],
    "ans": 1,
    "exp": "The $elemMatch operator is a fundamental query selector in MongoDB: Selects documents if element in the array field matches all the specified $elemMatch conditions."
  },
  {
    "id": 466,
    "cat": "Validation & Security",
    "q": "Find the Vulnerability: req.query.filter is directly passed to db.collection.find({ field: req.query.filter }). What happens if an attacker sends '?filter[$elemMatch]=something'?",
    "opts": [
      "NoSQL Injection. The query becomes { field: { $elemMatch: 'something' } }, potentially bypassing logic.",
      "SQL Injection. The database crashes.",
      "Nothing, Express sanitizes this by default.",
      "Throws a Type Error because $elemMatch is reserved."
    ],
    "ans": 0,
    "exp": "Attackers can pass objects via query strings. Without sanitization (like express-mongo-sanitize), MongoDB processes $elemMatch as a native operator."
  },
  {
    "id": 467,
    "cat": "MongoDB CRUD",
    "q": "Snippet: db.collection.find({ field: { $size: value } }). What does the $size operator do?",
    "opts": [
      "Encrypts the field before querying.",
      "Creates a new index on the field.",
      "Deletes the field from the document.",
      "Selects documents if the array field is a specified size."
    ],
    "ans": 3,
    "exp": "The $size operator is a fundamental query selector in MongoDB: Selects documents if the array field is a specified size."
  },
  {
    "id": 468,
    "cat": "Validation & Security",
    "q": "Find the Vulnerability: req.query.filter is directly passed to db.collection.find({ field: req.query.filter }). What happens if an attacker sends '?filter[$size]=something'?",
    "opts": [
      "NoSQL Injection. The query becomes { field: { $size: 'something' } }, potentially bypassing logic.",
      "Nothing, Express sanitizes this by default.",
      "SQL Injection. The database crashes.",
      "Throws a Type Error because $size is reserved."
    ],
    "ans": 0,
    "exp": "Attackers can pass objects via query strings. Without sanitization (like express-mongo-sanitize), MongoDB processes $size as a native operator."
  },
  {
    "id": 469,
    "cat": "Express Architecture & MVC",
    "q": "What is the specific purpose of `req.body` in an Express application?",
    "opts": [
      "Contains key-value pairs of data submitted in the request body (requires middleware).",
      "Closes the server connection permanently.",
      "Restarts the Node.js event loop.",
      "Emits a global event to all connected websockets."
    ],
    "ans": 0,
    "exp": "`req.body` is a core part of the Express Request/Response API. Contains key-value pairs of data submitted in the request body (requires middleware)."
  },
  {
    "id": 470,
    "cat": "Express Architecture & MVC",
    "q": "What is the specific purpose of `req.cookies` in an Express application?",
    "opts": [
      "Restarts the Node.js event loop.",
      "Emits a global event to all connected websockets.",
      "Closes the server connection permanently.",
      "When using cookie-parser, contains cookies sent by the request."
    ],
    "ans": 3,
    "exp": "`req.cookies` is a core part of the Express Request/Response API. When using cookie-parser, contains cookies sent by the request."
  },
  {
    "id": 471,
    "cat": "Express Architecture & MVC",
    "q": "What is the specific purpose of `req.ip` in an Express application?",
    "opts": [
      "Closes the server connection permanently.",
      "Restarts the Node.js event loop.",
      "Contains the remote IP address of the request.",
      "Emits a global event to all connected websockets."
    ],
    "ans": 2,
    "exp": "`req.ip` is a core part of the Express Request/Response API. Contains the remote IP address of the request."
  },
  {
    "id": 472,
    "cat": "Express Architecture & MVC",
    "q": "What is the specific purpose of `req.method` in an Express application?",
    "opts": [
      "Emits a global event to all connected websockets.",
      "Closes the server connection permanently.",
      "Contains a string corresponding to the HTTP method of the request.",
      "Restarts the Node.js event loop."
    ],
    "ans": 2,
    "exp": "`req.method` is a core part of the Express Request/Response API. Contains a string corresponding to the HTTP method of the request."
  },
  {
    "id": 473,
    "cat": "Express Architecture & MVC",
    "q": "What is the specific purpose of `req.params` in an Express application?",
    "opts": [
      "Restarts the Node.js event loop.",
      "Emits a global event to all connected websockets.",
      "Closes the server connection permanently.",
      "An object containing properties mapped to the named route 'parameters'."
    ],
    "ans": 3,
    "exp": "`req.params` is a core part of the Express Request/Response API. An object containing properties mapped to the named route 'parameters'."
  },
  {
    "id": 474,
    "cat": "Express Architecture & MVC",
    "q": "What is the specific purpose of `req.path` in an Express application?",
    "opts": [
      "Contains the path part of the request URL.",
      "Closes the server connection permanently.",
      "Restarts the Node.js event loop.",
      "Emits a global event to all connected websockets."
    ],
    "ans": 0,
    "exp": "`req.path` is a core part of the Express Request/Response API. Contains the path part of the request URL."
  },
  {
    "id": 475,
    "cat": "Express Architecture & MVC",
    "q": "What is the specific purpose of `req.query` in an Express application?",
    "opts": [
      "Restarts the Node.js event loop.",
      "Emits a global event to all connected websockets.",
      "Closes the server connection permanently.",
      "An object containing a property for each query string parameter in the route."
    ],
    "ans": 3,
    "exp": "`req.query` is a core part of the Express Request/Response API. An object containing a property for each query string parameter in the route."
  },
  {
    "id": 476,
    "cat": "Express Architecture & MVC",
    "q": "What is the specific purpose of `req.secure` in an Express application?",
    "opts": [
      "Restarts the Node.js event loop.",
      "Emits a global event to all connected websockets.",
      "Closes the server connection permanently.",
      "A boolean property that is true if a TLS connection is established."
    ],
    "ans": 3,
    "exp": "`req.secure` is a core part of the Express Request/Response API. A boolean property that is true if a TLS connection is established."
  },
  {
    "id": 477,
    "cat": "Express Architecture & MVC",
    "q": "What is the specific purpose of `res.append()` in an Express application?",
    "opts": [
      "Restarts the Node.js event loop.",
      "Emits a global event to all connected websockets.",
      "Closes the server connection permanently.",
      "Appends the specified value to the HTTP response header field."
    ],
    "ans": 3,
    "exp": "`res.append()` is a core part of the Express Request/Response API. Appends the specified value to the HTTP response header field."
  },
  {
    "id": 478,
    "cat": "Express Architecture & MVC",
    "q": "What is the specific purpose of `res.cookie()` in an Express application?",
    "opts": [
      "Emits a global event to all connected websockets.",
      "Closes the server connection permanently.",
      "Sets a cookie name to value.",
      "Restarts the Node.js event loop."
    ],
    "ans": 2,
    "exp": "`res.cookie()` is a core part of the Express Request/Response API. Sets a cookie name to value."
  },
  {
    "id": 479,
    "cat": "Express Architecture & MVC",
    "q": "What is the specific purpose of `res.clearCookie()` in an Express application?",
    "opts": [
      "Closes the server connection permanently.",
      "Clears the cookie specified by name.",
      "Restarts the Node.js event loop.",
      "Emits a global event to all connected websockets."
    ],
    "ans": 1,
    "exp": "`res.clearCookie()` is a core part of the Express Request/Response API. Clears the cookie specified by name."
  },
  {
    "id": 480,
    "cat": "Express Architecture & MVC",
    "q": "What is the specific purpose of `res.download()` in an Express application?",
    "opts": [
      "Restarts the Node.js event loop.",
      "Emits a global event to all connected websockets.",
      "Transfers the file at path as an 'attachment'.",
      "Closes the server connection permanently."
    ],
    "ans": 2,
    "exp": "`res.download()` is a core part of the Express Request/Response API. Transfers the file at path as an 'attachment'."
  },
  {
    "id": 481,
    "cat": "Express Architecture & MVC",
    "q": "What is the specific purpose of `res.json()` in an Express application?",
    "opts": [
      "Restarts the Node.js event loop.",
      "Emits a global event to all connected websockets.",
      "Closes the server connection permanently.",
      "Sends a JSON response."
    ],
    "ans": 3,
    "exp": "`res.json()` is a core part of the Express Request/Response API. Sends a JSON response."
  },
  {
    "id": 482,
    "cat": "Express Architecture & MVC",
    "q": "What is the specific purpose of `res.redirect()` in an Express application?",
    "opts": [
      "Restarts the Node.js event loop.",
      "Emits a global event to all connected websockets.",
      "Closes the server connection permanently.",
      "Redirects to the URL derived from the specified path."
    ],
    "ans": 3,
    "exp": "`res.redirect()` is a core part of the Express Request/Response API. Redirects to the URL derived from the specified path."
  },
  {
    "id": 483,
    "cat": "Express Architecture & MVC",
    "q": "What is the specific purpose of `res.render()` in an Express application?",
    "opts": [
      "Renders a view and sends the rendered HTML string to the client.",
      "Closes the server connection permanently.",
      "Emits a global event to all connected websockets.",
      "Restarts the Node.js event loop."
    ],
    "ans": 0,
    "exp": "`res.render()` is a core part of the Express Request/Response API. Renders a view and sends the rendered HTML string to the client."
  },
  {
    "id": 484,
    "cat": "Express Architecture & MVC",
    "q": "What is the specific purpose of `res.send()` in an Express application?",
    "opts": [
      "Restarts the Node.js event loop.",
      "Emits a global event to all connected websockets.",
      "Closes the server connection permanently.",
      "Sends the HTTP response."
    ],
    "ans": 3,
    "exp": "`res.send()` is a core part of the Express Request/Response API. Sends the HTTP response."
  },
  {
    "id": 485,
    "cat": "Express Architecture & MVC",
    "q": "What is the specific purpose of `res.sendFile()` in an Express application?",
    "opts": [
      "Closes the server connection permanently.",
      "Transfers the file at the given path.",
      "Emits a global event to all connected websockets.",
      "Restarts the Node.js event loop."
    ],
    "ans": 1,
    "exp": "`res.sendFile()` is a core part of the Express Request/Response API. Transfers the file at the given path."
  },
  {
    "id": 486,
    "cat": "Express Architecture & MVC",
    "q": "What is the specific purpose of `res.sendStatus()` in an Express application?",
    "opts": [
      "Restarts the Node.js event loop.",
      "Emits a global event to all connected websockets.",
      "Closes the server connection permanently.",
      "Sets the response HTTP status code and send its string representation."
    ],
    "ans": 3,
    "exp": "`res.sendStatus()` is a core part of the Express Request/Response API. Sets the response HTTP status code and send its string representation."
  },
  {
    "id": 487,
    "cat": "Express Architecture & MVC",
    "q": "What is the specific purpose of `res.set()` in an Express application?",
    "opts": [
      "Restarts the Node.js event loop.",
      "Closes the server connection permanently.",
      "Sets the response's HTTP header field to value.",
      "Emits a global event to all connected websockets."
    ],
    "ans": 2,
    "exp": "`res.set()` is a core part of the Express Request/Response API. Sets the response's HTTP header field to value."
  },
  {
    "id": 488,
    "cat": "Express Architecture & MVC",
    "q": "What is the specific purpose of `res.status()` in an Express application?",
    "opts": [
      "Sets the HTTP status for the response.",
      "Closes the server connection permanently.",
      "Emits a global event to all connected websockets.",
      "Restarts the Node.js event loop."
    ],
    "ans": 0,
    "exp": "`res.status()` is a core part of the Express Request/Response API. Sets the HTTP status for the response."
  },
  {
    "id": 489,
    "cat": "Middleware",
    "q": "Predict the Output:\napp.use((req, res, next) => {\n  setTimeout(() => next(new Error('Fail')), 16);\n});\napp.get('/', (req, res) => res.send('OK'));\napp.use((err, req, res, next) => res.send('Caught'));",
    "opts": [
      "Crash / Unhandled Exception",
      "OK",
      "Caught",
      "Hangs"
    ],
    "ans": 2,
    "exp": "The first middleware waits 16ms, then calls next(error). Express skips the route handler and hits the error middleware, sending 'Caught'."
  },
  {
    "id": 490,
    "cat": "Middleware",
    "q": "Predict the Output:\napp.use((req, res, next) => {\n  setTimeout(() => next(new Error('Fail')), 36);\n});\napp.get('/', (req, res) => res.send('OK'));\napp.use((err, req, res, next) => res.send('Caught'));",
    "opts": [
      "Crash / Unhandled Exception",
      "OK",
      "Hangs",
      "Caught"
    ],
    "ans": 3,
    "exp": "The first middleware waits 36ms, then calls next(error). Express skips the route handler and hits the error middleware, sending 'Caught'."
  },
  {
    "id": 491,
    "cat": "Middleware",
    "q": "Predict the Output:\napp.use((req, res, next) => {\n  setTimeout(() => next(), 16);\n});\napp.get('/', (req, res) => res.send('OK'));\napp.use((err, req, res, next) => res.send('Caught'));",
    "opts": [
      "Caught",
      "OK",
      "Hangs",
      "Crash / Unhandled Exception"
    ],
    "ans": 1,
    "exp": "The first middleware waits 16ms, then calls next(). The route handler executes, sending 'OK'. The error middleware is skipped."
  },
  {
    "id": 492,
    "cat": "Middleware",
    "q": "Predict the Output:\napp.use((req, res, next) => {\n  setTimeout(() => next(), 16);\n});\napp.get('/', (req, res) => res.send('OK'));\napp.use((err, req, res, next) => res.send('Caught'));",
    "opts": [
      "OK",
      "Hangs",
      "Caught",
      "Crash / Unhandled Exception"
    ],
    "ans": 0,
    "exp": "The first middleware waits 16ms, then calls next(). The route handler executes, sending 'OK'. The error middleware is skipped."
  },
  {
    "id": 493,
    "cat": "Middleware",
    "q": "Predict the Output:\napp.use((req, res, next) => {\n  setTimeout(() => next(new Error('Fail')), 45);\n});\napp.get('/', (req, res) => res.send('OK'));\napp.use((err, req, res, next) => res.send('Caught'));",
    "opts": [
      "Crash / Unhandled Exception",
      "Hangs",
      "OK",
      "Caught"
    ],
    "ans": 3,
    "exp": "The first middleware waits 45ms, then calls next(error). Express skips the route handler and hits the error middleware, sending 'Caught'."
  },
  {
    "id": 494,
    "cat": "Middleware",
    "q": "Predict the Output:\napp.use((req, res, next) => {\n  setTimeout(() => next(), 37);\n});\napp.get('/', (req, res) => res.send('OK'));\napp.use((err, req, res, next) => res.send('Caught'));",
    "opts": [
      "Crash / Unhandled Exception",
      "OK",
      "Hangs",
      "Caught"
    ],
    "ans": 1,
    "exp": "The first middleware waits 37ms, then calls next(). The route handler executes, sending 'OK'. The error middleware is skipped."
  },
  {
    "id": 495,
    "cat": "Middleware",
    "q": "Predict the Output:\napp.use((req, res, next) => {\n  setTimeout(() => next(new Error('Fail')), 12);\n});\napp.get('/', (req, res) => res.send('OK'));\napp.use((err, req, res, next) => res.send('Caught'));",
    "opts": [
      "Crash / Unhandled Exception",
      "OK",
      "Hangs",
      "Caught"
    ],
    "ans": 3,
    "exp": "The first middleware waits 12ms, then calls next(error). Express skips the route handler and hits the error middleware, sending 'Caught'."
  },
  {
    "id": 496,
    "cat": "Middleware",
    "q": "Predict the Output:\napp.use((req, res, next) => {\n  setTimeout(() => next(), 40);\n});\napp.get('/', (req, res) => res.send('OK'));\napp.use((err, req, res, next) => res.send('Caught'));",
    "opts": [
      "Crash / Unhandled Exception",
      "Caught",
      "OK",
      "Hangs"
    ],
    "ans": 2,
    "exp": "The first middleware waits 40ms, then calls next(). The route handler executes, sending 'OK'. The error middleware is skipped."
  },
  {
    "id": 497,
    "cat": "Middleware",
    "q": "Predict the Output:\napp.use((req, res, next) => {\n  setTimeout(() => next(new Error('Fail')), 18);\n});\napp.get('/', (req, res) => res.send('OK'));\napp.use((err, req, res, next) => res.send('Caught'));",
    "opts": [
      "OK",
      "Caught",
      "Hangs",
      "Crash / Unhandled Exception"
    ],
    "ans": 1,
    "exp": "The first middleware waits 18ms, then calls next(error). Express skips the route handler and hits the error middleware, sending 'Caught'."
  },
  {
    "id": 498,
    "cat": "Middleware",
    "q": "Predict the Output:\napp.use((req, res, next) => {\n  setTimeout(() => next(new Error('Fail')), 38);\n});\napp.get('/', (req, res) => res.send('OK'));\napp.use((err, req, res, next) => res.send('Caught'));",
    "opts": [
      "Caught",
      "OK",
      "Crash / Unhandled Exception",
      "Hangs"
    ],
    "ans": 0,
    "exp": "The first middleware waits 38ms, then calls next(error). Express skips the route handler and hits the error middleware, sending 'Caught'."
  },
  {
    "id": 499,
    "cat": "Middleware",
    "q": "Predict the Output:\napp.use((req, res, next) => {\n  setTimeout(() => next(), 16);\n});\napp.get('/', (req, res) => res.send('OK'));\napp.use((err, req, res, next) => res.send('Caught'));",
    "opts": [
      "OK",
      "Hangs",
      "Caught",
      "Crash / Unhandled Exception"
    ],
    "ans": 0,
    "exp": "The first middleware waits 16ms, then calls next(). The route handler executes, sending 'OK'. The error middleware is skipped."
  },
  {
    "id": 500,
    "cat": "Middleware",
    "q": "Predict the Output:\napp.use((req, res, next) => {\n  setTimeout(() => next(), 31);\n});\napp.get('/', (req, res) => res.send('OK'));\napp.use((err, req, res, next) => res.send('Caught'));",
    "opts": [
      "Caught",
      "Hangs",
      "Crash / Unhandled Exception",
      "OK"
    ],
    "ans": 3,
    "exp": "The first middleware waits 31ms, then calls next(). The route handler executes, sending 'OK'. The error middleware is skipped."
  }
];