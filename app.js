const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const { MongoClient, ObjectId } = require('mongodb');



const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));


const DB_URL = 'mongodb://mongo:27017';
const DB_NAME = 'appointments';
let db;

//------------------------------------------------------------------------//
MongoClient.connect(DB_URL, { useUnifiedTopology: true }).then(client => {
  db = client.db(DB_NAME);
  console.log('Connected to MongoDB');
});

const VIEWS_DIR = path.join(__dirname, 'views');

//---------------------------------------------------------------------//
app.get('/', (req, res) => {
  res.sendFile(path.join(VIEWS_DIR, 'create.html'));
});

//----------------------------------------------------------------------//

app.post('/create', async (req, res) => {
  const { title, option1, option2, option3 } = req.body;
  const result = await db.collection('appointments').insertOne({
    title, options: [option1, option2, option3], responses: []
  });
  res.redirect(`/reply/${result.insertedId}`);
});

//--------------------------bug  here----------------------------------------------//

const fs = require('fs');

app.get('/reply/:id', async (req, res) => {
  console.log("Looking up appointment:", req.params.id);

  const doc = await db.collection('appointments').findOne({ _id: new ObjectId(req.params.id) });
  if (!doc) return res.send("Not found");

  console.log("Found:", doc);

  const replyPath = path.join(VIEWS_DIR, 'reply.html');

  fs.readFile(replyPath, 'utf8', (err, html) => {
    if (err) return res.status(500).send("Template load error");

    let filled = html
  .replace('{{title}}', doc.title)
  .replace('{{option1}}', doc.options[0] || '')
  .replace('{{option2}}', doc.options[1] || '')
  .replace('{{option3}}', doc.options[2] || '')
  .replace(/{{id}}/g, doc._id.toString());

    res.send(filled);
  });
});













//-----------------------------------------//
app.post('/reply/:id', async (req, res) => {
  const name = req.body.name;
  const responses = Array.isArray(req.body.responses) ? req.body.responses : [req.body.responses];
  await db.collection('appointments').updateOne(
    { _id: new ObjectId(req.params.id) },
    { $push: { responses: { name, responses } } }
  );
  res.redirect(`/results/${req.params.id}`);
});

//-----------------------------------------//
app.get('/results/:id', async (req, res) => {
  const doc = await db.collection('appointments').findOne({ _id: new ObjectId(req.params.id) });
  if (!doc) return res.send("Not found");

  const counts = [0, 0, 0];
  doc.responses.forEach(r => {
    r.responses.forEach((v, idx) => {
      const index = doc.options.indexOf(v);
      if (index >= 0) counts[index]++;
    });
  });

  let html = await require('fs').promises.readFile(path.join(VIEWS_DIR, 'results.html'), 'utf8');
  html = html.replace('{{ title }}', doc.title)
             .replace('{{ option1 }}', doc.options[0] || '')
             .replace('{{ option2 }}', doc.options[1] || '')
             .replace('{{ option3 }}', doc.options[2] || '')
             .replace('{{ count1 }}', counts[0])
             .replace('{{ count2 }}', counts[1])
             .replace('{{ count3 }}', counts[2]);

  res.send(html);
});

const PORT = 3000;
app.listen(PORT, () => console.log(`App running on http://localhost:${PORT}`));
