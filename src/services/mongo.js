const mongoose = require('mongoose');
const { DB_HOST = 'mongodb://localhost' } = process.env;


function connect() {
  mongoose.set('debug', true);
  return mongoose.connect(DB_HOST);
}

module.exports = {
  connect,
  mongoose
};
