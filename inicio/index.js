class Cliente {
    #cpf
    constructor(nome, cpf, endereco) {
        this.nome = nome
        this.endereco = endereco
        this.telefones = new Set()
        this.#cpf = cpf
    }

    get pegarCpf() {
        return this.#cpf
    }

    nomeUp() {
        return this.nome.toUpperCase()
    }
    nomeLow() {
        return this.nome.toLowerCase()
    }
}

class Telefone {
    constructor(ddd, numero) {
        this.ddd = ddd
        this.numero = numero
    }
}

class Endereco {
    constructor(estado, cidade, rua, numero) {
        this.estado = estado
        this.cidade = cidade
        this.rua = rua
        this.numero = numero
    }
    estadoUp() {
        return this.estado.toUpperCase()
    }
    estadoLow() {
        return this.estado.toLowerCase()
    }
    cidadeUp() {
        return this.cidade.toUpperCase()
    }
    cidadeLow() {
        return this.cidade.toLowerCase()
    }
    ruaUp() {
        return this.rua.toUpperCase()
    }
    ruaLow() {
        return this.rua.toLowerCase()
    }

}

class Empresa {
    #cnpj
    constructor(razaoSocial, nomeFantasia, cnpj, endereco) {
        this.endereco
        this.nomeFantasia = nomeFantasia
        this.razaoSocial = razaoSocial
        this.#cnpj = cnpj
        this.clientes = new Set()
        this.telefones = new Set()
        this.endereco = endereco
    }

    get pegarCnpj() {
        return this.#cnpj
    }

    detalhe() {
        let empresaTxt = "Razão Social: " + this.razaoSocial + "\nNome Fantasia: " + this.nomeFantasia + "\n-----------------------------------"
        for (let c of this.clientes) {
            empresaTxt += "\n\nNome: " + c.nome + "\nEstado: " + c.endereco.estado + " cidade: " + c.endereco.cidade + " número: " + c.endereco.numero
            for (let t of c.telefones) {
                empresaTxt += "\nddd: " + t.ddd + " número: " + t.numero
            }
        }
        return empresaTxt
    }
    nomeFantasiaUp() {
        return this.nomeFantasia.toUpperCase()
    }
    nomeFantasiaLow() {
        return this.nomeFantasia.toLowerCase()
    }
    razaoSocialUp() {
        return this.razaoSocial.toUpperCase()
    }
    razaoSocialLow() {
        return this.razaoSocial.toLowerCase()
    }

}

export {Cliente, Telefone, Endereco, Empresa}