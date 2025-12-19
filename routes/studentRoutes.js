let express = require('express');
let router = express.Router();


const students = [

    { id: 1, name: "Alice" },

    { id: 2, name: "Bob" },

    { id: 3, name: "Charlie" }

];

router.get('/', (req, res) => {
    res.send(`Students: ${students.map(student => student.name).join(', ')}`);
});

router.get('/:id', (req, res) => {
  let student = students.find(student => student.id == req.params.id);
  if (student) {
      res.send(`Student: ${student.name}`);
  } else {
      res.send('Student not found');
  }
});

module.exports = router;