const express =  require('express')
const app = express()
const cors = require('cors')
const port = process.env.PORT || 5000;

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
    res.send('Hello World of War')
})

app.get('/data', (req, res) => {
    res.send('show my data')
})

app.listen(port, () => {
    console.log(`my first app started from  ${port}`)
})

const users = [
    {id: 1, name: 'sabana', email: 'sabana@email.com'},
    {id: 2, name: 'sabnoor', email: 'sabnoor@email.com'},
    {id: 3, name: 'monir', email: 'monir@email.com'}
]

app.get('/users', (req, res) => {
    res.send(users)
})


app.post('/users', (req, res) => {
    const newUser = req.body
    newUser.id = users.length + 1

    users.push(newUser)
    res.send(newUser)
    
})