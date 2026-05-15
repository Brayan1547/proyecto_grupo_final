const express = require( 'express' );       

const app = express();                      

const PORT = 3000;     

app.get( '/health',function(request, response){
    response.json({
        msg:'ecomerce'
    })
});

app.use('/users', require ('./routes/user.router.js'));
app.use('/productos', require ('./routes/prueba.js'));




app.listen( PORT, function() {
    console.log( `Server running on: http://localhost:${ PORT }`)


    
} );

