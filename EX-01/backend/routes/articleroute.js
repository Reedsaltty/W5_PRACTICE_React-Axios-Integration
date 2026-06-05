import express from 'express'
import {articles, categories, journalists } from '../models/data.js'
const router = express.Router();
router.get('/journalist', (req, res) =>{
    res.json(journalists)
})

router.get('/journalist/:id', (req, res) =>{
    const journalistID =parseInt(req.params.id)
    const journalist = journalists.find((JID) => JID.id === journalistID)
    if(!journalist) return res.status(404).json({ error : 'Not found'})
    res.json(journalist)
})
router.get('/article' , (req, res) => {
    res.json(articles)
})
router.get('/article/:id', (req, res) =>{
    const articleID =parseInt(req.params.id)
    const article = articles.find((AID) => AID.id === articleID)
    if(!article) return res.status(404).json({ error : 'Not found'})
        res.json(article)
})

router.get('/categories', (req, res) => {
    res.json(categories)
})

router.get('/categories/:id', (req, res) =>{
    const categoriesID =parseInt(req.params.id)
    const category = categories.find((CID) => CID.id === categoriesID)
    if(!category) return res.status(404).json({ error : 'Not found'})
        res.json(category)
})
router.delete('/article/:id', (req,res) => {
    const articleID =parseInt(req.params.id)
    const article = articles.find((AID) => AID.id === articleID)
    if(!article) return res.status(404).json({ error : 'Not found'})
    articles.filter((arti) => arti.id !== articleID)
    res.status(200).json({article : `${articleID} has been deleted`})

})

router.post('/article', (req,res) => {
    const {title, content, journalistID, categoriesID} = req.body;
    const data = { id : (articles.length() + 1), title : title , content : content, journalistID : journalistID, categoriesID : categoriesID  }
    articles.push(data)
})

export default router ;

