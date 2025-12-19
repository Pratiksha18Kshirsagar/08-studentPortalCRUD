let express = require('express');

let router = express.Router();    


const courses = [

{ id: 1, name: "Frontend", description: "HTML, CSS, JS, React" },

{ id: 2, name: "Backend", description: "Node.js, Express, MongoDB" }

];

router.get('/', (req, res) => {         
    res.send(`Courses: ${courses.map(course => course.name).join(', ')}`);
}       );

router.get('/:id', (req, res) => {        
    let course = courses.find(course => course.id == req.params.id);            
    if (course) {            
        res.send(`Course: ${course.name} - ${course.description}`);        
    } else {            
        res.send('Course not found');        
    }
}       );  
module.exports = router;