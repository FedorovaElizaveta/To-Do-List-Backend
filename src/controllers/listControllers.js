import { prisma } from "../config/db.js";

const colors = {
  RED: "red",
  ORANGE: "orange",
  YELLOW: "yellow",
  GREEN: "green",
  LIGHTBLUE: "lightblue",
  BLUE: "blue",
  PURPLE: "purple",
  CORAL: "coral",
  PINK: "pink",
  BROWN: "brown",
  GREY: "grey",
  BEIGE: "beige",
};

export const getAllLists = async (req, res) => {
  const lists = await prisma.todoList.findMany({
    include: { tasks: { orderBy: { createdAt: "asc" } } },
    orderBy: { createdAt: "asc" },
  });

  if (lists.length === 0)
    res.status(404).json({ error: "No to-do lists found" });

  res.status(200).json({
    status: "200",
    message: "To-do lists found ",
    total: lists.length,
    data: lists,
  });
};

export const addList = async (req, res) => {
  const { title, themeColor } = req.body;

  if (!title) res.status(404).json({ error: "List title is not provided" });

  const color = colors[themeColor.toUpperCase()]
    ? themeColor.toLowerCase()
    : colors.BLUE;

  const newList = await prisma.todoList.create({
    data: {
      title,
      themeColor: color,
    },
    include: { tasks: true },
  });

  res.status(201).json({
    status: "201",
    message: "List created",
    data: newList,
  });
};

export const updateListName = async (req, res) => {
  const { id } = req.params;
  const { title, themeColor } = req.body;

  const list = await prisma.todoList.findUnique({ where: { id } });

  if (!list) res.status(404).json({ error: "To-do list not found" });

  const data = {};

  if (title) data.title = title;
  if (themeColor)
    data.themeColor =
      colors[themeColor.toUpperCase()] && themeColor.toLowerCase();

  if (Object.keys(data).length === 0)
    res.status(400).json({ error: "No data provided" });

  const updatedList = await prisma.todoList.update({
    where: { id },
    data,
    include: { tasks: true },
  });

  res.status(200).json({
    status: "200",
    message: "To-do list updated",
    data: updatedList,
  });
};

export const deleteList = async (req, res) => {
  const { id } = req.params;

  const list = await prisma.todoList.findUnique({
    where: { id },
  });

  if (!list) res.status(404).json({ error: "To-do list not found" });

  await prisma.todoList.delete({ where: { id } });

  res.status(204).end();
};
