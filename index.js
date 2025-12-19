let express = require('express');
let app = express();
let port = 3000;
let studentRoutes = require('./routes/studentRoutes');
let courseRoutes = require('./routes/courseRoutes');

app.get('/', (req, res) => {
    res.send('Welcome to the API');
});

app.use('/students', studentRoutes);
app.use('/courses', courseRoutes);

app.use((req, res) => {
    res.status(404).send("page not found");
});


app.listen(port, ()=>{
    console.log(`Server is running on http://localhost:${port}`);
});