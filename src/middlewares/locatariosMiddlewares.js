function validarDados (req, res, next){
    const {nome,telefone, cpf_cnpj} = req.body;

    if(!nome) {
        res.json({
            type: "warning",
            description: "coluna nome nao informada"
        })
    }
    if(!telefone) {
        res.json({
            type: "warning",
            description: "coluna telefone nao informada"
        })
    }
    if(!cpf_cnpj) {
        res.json({
            type: "warning",
            description: "coluna cpf_cnpj nao informada"
        })
    }
    
    next();
}

module.exports = {
    validarDados
}