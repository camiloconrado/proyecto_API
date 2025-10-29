import express from "express";

const route = express.Router();

route.get("/", (req, res) => {
    res.send({
        message: "OK",
        status: 200,
        type: "get"
    });
})

route.delete("/", (req, res) => {
    res.send({
        message: "Eliminando cliente",
        status: 200,
        type: "delete"
    });
})

route.put("/", (req, res) => {
    res.send({
        message: "actualizando clientes",
        status: 200,
        type: "put"
    });
})

route.patch("/", (req, res) => {
    res.send({
        message: "actualizando cliente parcialmente",
        status: 200,
        type: "patch"
    });
})

export default route;