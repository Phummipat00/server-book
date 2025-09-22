const Book = require('../models/book.model');
exports.getAllBooks = (req, res) => {
	Book.getAll((err, data) => {
		if (err) return res.status(500).send({ message: err.message });
		res.send(data);
	});
};
exports.getBookById = (req, res) => {
	Book.getById(req.params.id, (err, data) => {
		if (err) return res.status(500).send({ message: err.message });
		if (!data) return res.status(404).send({ message: 'Book not found' });
		res.send(data);
	});
};
exports.createBook = (req, res) => {
	Book.create(req.body, (err, data) => {
		if (err) return res.status(500).send({ message: err.message });
		res.status(201).send(data);
	});
};
exports.updateBook = (req, res) => {
	Book.update(req.params.id, req.body, (err, data) => {
		if (err) return res.status(500).send({ message: err.message });
		res.send(data);
	});
};
exports.deleteBook = (req, res) => {
	Book.delete(req.params.id, (err, data) => {
		if (err) return res.status(500).send({ message: err.message });
		res.send({ message: 'Book deleted' });
	});
};
