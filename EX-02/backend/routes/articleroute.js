import express from "express";
import { articles, categories, journalists } from "../models/data.js";
const router = express.Router();
router.get("/journalist", (req, res) => {
  res.json(journalists);
});

router.get("/journalist/:id", (req, res) => {
  const journalistID = parseInt(req.params.id);
  const journalist = journalists.find((JID) => JID.id === journalistID);
  if (!journalist) return res.status(404).json({ error: "Not found" });
  res.json(journalist);
});
router.get("/article", (req, res) => {
  res.json(articles);
});
router.get("/article/:id", (req, res) => {
  const articleID = parseInt(req.params.id);
  const article = articles.find((AID) => AID.id === articleID);
  if (!article) return res.status(404).json({ error: "Not found" });
  res.json(article);
});

router.get("/categories", (req, res) => {
  res.json(categories);
});

router.get("/categories/:id", (req, res) => {
  const categoriesID = parseInt(req.params.id);
  const category = categories.find((CID) => CID.id === categoriesID);
  if (!category) return res.status(404).json({ error: "Not found" });
  res.json(category);
});
router.delete("/article/:id", (req, res) => {
  const articleID = parseInt(req.params.id);
  const article = articles.find((AID) => AID.id === articleID);
  if (!article) return res.status(404).json({ error: "Not found" });
  const index = articles.findIndex(a => a.id === articleID)
  articles.splice(index, 1)
  res.status(200).json({ article: `${articleID} has been deleted` });
  console.log("delete success")
});

router.post("/article", (req, res) => {
  const { title, content, journalistId, categoryId } = req.body;
  const data = {
    id: articles.length + 1,
    title: title,
    content: content,
    journalistId: journalistId,
    categoryId: categoryId,
  };
  articles.push(data);
  console.log("post sucess");
  res.end("data post sucess");
});

router.put("/article/:id", (req, res) => {
  const articleId = parseInt(req.params.id);
  const { title, content, journalistId, categoryId } = req.body;
  const article = articles.find((a) => a.id === articleId);
  if (!article) return res.status(404).json({ article: "resource Not found" });
  article.title = title;
  article.content = content;
  article.journalistId = journalistId;
  article.categoryId = categoryId;
  console.log("put sucess");

  res.json(article);
});

export default router;
