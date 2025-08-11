const express = require('express')
const app = express()
app.use(express.json())
const items = []

app.get("/getData", (req, res) =>
{
    res.send("hello")
})
// post Method

app.post('/postData', (req, res) =>
{
    const {name} = req.body
    const newItem = {id:items.length+1, name}
    items.push(newItem)
    res.status(201).json(newItem)
})


// get data from fake db

app.get('/items' , (req, res)=>
{
    res.status(201).json(items)
})

//updating lists
app.put('/change/:id', (req, res) =>
{
    const {id} = req.params
    const {name} = req.body
    const update = items.find(each => each.id ===parseInt(id))
    if(!update)
    {
        return res.status(401).send("cantnot find the data")
    }
    
    update.name = name
    res.send("201").json("updating successfully completed")

})

app.delete('/delete/:id' , (req, res)=>
{
    const {id} = req.params
    const check = items.find(each => each.id === parseInt(id))
    if(!check) 
    {
        return res.send("can't find")
    }
    items.splice(id , 1)
    res.send("successfully deleted")
})

app.listen(3000, ()=>
{
    console.log("Server run at http://localhost:3000")
})