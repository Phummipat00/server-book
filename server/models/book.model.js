const db = require('./db');
const Book = {
	getAll: (result) => {
		db.query('SELECT * FROM books', (err, res) => {
			if (err) return result(err, null);
			result(null, res);
		});
	},
	getById: (id, result) => {
		db.query('SELECT * FROM books WHERE id = ?', [id], (err, res) => {
			if (err) return result(err, null);
			result(null, res[0]);
		});
	},
	create: (data, result) => {
		db.query('INSERT INTO books SET ?', data, (err, res) => {
			if (err) return result(err, null);
			result(null, { id: res.insertId, ...data });
		});
	},
	update: (id, data, result) => {
		db.query('UPDATE books SET ? WHERE id = ?', [data, id], (err, res) => {
			if (err) return result(err, null);
			result(null, { id, ...data });
		});
	},
	delete: (id, result) => {
		db.query('DELETE FROM books WHERE id = ?', [id], (err, res) => {
			if (err) return result(err, null);
			result(null, res);
		});
	}
};
module.exports = Book;
