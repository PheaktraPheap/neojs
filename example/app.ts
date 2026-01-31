import { HttpServer } from '../src/core/HttpServer';
import { bodyParser } from '../src/middleware/body';

const app = new HttpServer();

// Use body parser for JSON / Form / FormData
app.use(bodyParser());

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin' && password === 'password') {
    res.json({ message: 'Login successful' });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

app.get('/users', (req, res) => {
  const { search, page, limit } = req.getQuery<{
    search?: string;
    page?: string;
    limit?: string;
  }>();

  if (search) {
    return res.json({
      message: 'Search users',
      search,
      page: Number(page ?? 1),
      limit: Number(limit ?? 10),
    });
  }

  res.json({ message: 'Get all users' });
});


app.get('/users/:id', (req, res) => {
  res.json({ message: 'Get user', id: req.params.id });
});

app.post('/users', (req, res) => {
  res.json({ message: 'Create user', body: req.body });
});

app.put('/users/:id', (req, res) => {
  res.json({ message: 'Update user', id: req.params.id, body: req.body });
});

app.patch('/users/:id', (req, res) => {
  res.json({ message: 'Patch user', id: req.params.id, body: req.body });
});

app.delete('/users/:id', (req, res) => {
  res.json({ message: 'Delete user', id: req.params.id });
});

app.listen(4000);
