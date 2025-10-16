const menus = require("../models/Menu");

const checkMenu = (req, res, next) => {
    try {
        const { id } = req.params;
    
        const menu = menus.find(e => e.id == id);
    
        if(!menu) {
            return res.status(400).json({ 
                message: "Not Found",
                data: null
            })
        }

        req.menu = menu;
    
        next();
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}

module.exports = checkMenu;