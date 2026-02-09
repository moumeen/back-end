import express from 'express';
const hostname = '127.0.0.1';
const app = express();
const port = 3000;

// Dummy mock data (nollautuu aina, kun sovelluksen käynnistää uudelleen)
const items = [
  {id: 1, name: 'Omena'},
  {id: 2, name: 'Appelsiini'},
  {id: 3, name: 'Banaaneja'},
];

// parsitaan json data pyynnöstä ja lisätään request-objektiin
app.use(express.json());

// API root
app.get('/', (req, res) => {
  res.send('This is dummy items API!');
});

// Get all items
app.get('/items', (req, res) => {
  res.json(items);
});

// Get item based on id
app.get('/items/:id', (req, res) => {
  console.log('getting item id:', req.params.id);
  const itemFound = items.find(item => item.id == req.params.id);
  if (itemFound) {
    res.json(itemFound);
  } else {
    res.status(404).json({message: 'item not found'});
  }
});

// Update item
app.put('/items/:id', (req, res) => {
  const itemIndex = items.findIndex(item => item.id == req.params.id);
  if (itemIndex !== -1) {
    items[itemIndex] = { id: parseInt(req.params.id), ...req.body };
    res.json({message: 'item updated', item: items[itemIndex]});
  } else {
    res.status(404).json({message: 'item not found'});
  }
});

// Delete item
app.delete('/items/:id', (req, res) => {
  const itemIndex = items.findIndex(item => item.id == req.params.id);
  if (itemIndex !== -1) {
    const deletedItem = items.splice(itemIndex, 1);
    res.json({message: 'item deleted', item: deletedItem[0]});
  } else {
    res.status(404).json({message: 'item not found'});
  }
});

// Add new item
app.post('/items', (req, res) => {
  //console.log('add item request body', req.body);
  // Generate new ID as max existing id + 1
  const maxId = items.length > 0 ? Math.max(...items.map(item => item.id)) : 0;
  const newItem = { id: maxId + 1, ...req.body };
  items.push(newItem);
  res.status(201).json({message: 'new item added', item: newItem});
});

app.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
