const express = require('express');
const cors = require('cors');
require('dotenv').config();

const chatRoutes = require('./routes/chat');

const app = express();

app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.use('/api/chat', chatRoutes);

if (require.main === module) {
  const port = process.env.PORT || 4001;
  app.listen(port, () => {
    console.log('Server running on port ' + port);
  });
}

module.exports = app;

// prep for review
