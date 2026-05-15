const express = require('express');

const router = express.Router();

router.get('/',function(req, res){
    res.json({ 
        msg:'obtiene todos los usuarios'
    });
} );

router.put('/',function(req, res){
    res.json({ 
        msg:'actualizacion total de todos los usuarios'
    });
} );

router.patch('/',function(req, res){
    res.json({ 
        msg:'actualizacion parcial el usuario'
    });
} );

router.delete('/',function(req, res){
    res.json({ 
        msg:'elimina un usuario'
    });
} );

module.exports = router;