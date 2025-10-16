let menus = require("../models/Menu")
class MenuController {
    getAll(req, res) {
        try {
            return res.status(200).json({ 
                message: "Done",
                data: menus
            })
        } catch (error) {
            return res.status(500).json({ message: error.message })
        }
    }

    getById(req, res) {
        try {
            const menu = req.menu;

            return res.status(200).json({ 
                message: "Done",
                data: menu
            })
        } catch (error) {
            return res.status(500).json({ message: error.message })
        }
    }

    add(req, res) {
        try {
            const { title, image, price, category, sizes } = req.body;

            if(!title || !image || !price || !category) {
                return res.status(400).json({ 
                    message: "All these `title, image, price, category` is required",
                    data: null
                })
            }

            const randomId = new Date().getTime();

            menus.push({
                id: randomId,
                title,
                price,
                category,
                image,
                sizes
            }) 

            return res.status(200).json({ 
                message: "Done",
                data: menus
            })
        } catch (error) {
            return res.status(500).json({ message: error.message })
        }
    }

    update(req, res) {
        try {
            const menu = req.menu;

            const { title, image, price, category, sizes } = req.body;

            if(!title || !image || !price || !category) {
                return res.status(400).json({ 
                    message: "All these `title, image, price, category` is required",
                    data: null
                })
            }

            menu.title = title
            menu.price = price
            menu.category = category
            menu.image = image
            menu.sizes = sizes

            return res.status(200).json({ 
                message: "Done",
                data: menu
            })
        } catch (error) {
            return res.status(500).json({ message: error.message })
        }
    }

    remove(req, res) {
        try {
            const { id } = req.params;

            menus = menus.filter(e => e.id != id);

            return res.status(200).json({ 
                message: "Done",
                data: null
            })
        } catch (error) {
            return res.status(500).json({ message: error.message })
        }
    }
}

module.exports = new MenuController();