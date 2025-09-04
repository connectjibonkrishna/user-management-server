const express = require('express');
const cors = require('cors');
const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('This is from users management');
});

app.post('/users', (req, res) => {
    console.log('user post method');
    console.log(req.body);
    const newUser = req.body;
    newUser.id = users.length + 1;
    users.push(newUser);
    res.send(newUser);
})

const users = [
    {id: 1, name: 'Jibon', email: 'jibon@gmail.com'},
    {id: 2, name: 'Krishna', email: 'krishna@gmail.com'},
    {id: 3, name: 'Setu', email: 'setu@gmail.com'},
]

app.get('/users', (req, res) => {
    res.send(users);
});

app.listen(port, () => {
    console.log(`Users Management Server is running on port: ${port}`);
});