import express from 'express'
// @ts-ignore
import pool from "./bd-init.js"

const app = express()
app.use(express.json())

const alltask: Record<string, any> = pool.query("select * from task")

app.get('/task', (req: express.Request, res:express.Response) => {
    res.send(alltask)
})
app.get('/task/:id', (req: express.Request, res: express.Response) => {
    const id: string| string[] = req.params.id
    const stack: Record<string, any> = pool.query("select * from task where id = $1", id)
    res.send(stack)
})
export default app
//console.log("проверка")
