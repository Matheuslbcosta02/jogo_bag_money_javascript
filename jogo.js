var nome = window.prompt("Bem-vindo(a) ao meu jogo. Qual seu nome?")
        nome = nome.toUpperCase()
        let dificuldade = -1
        while(dificuldade != 0 && dificuldade!= 1 && dificuldade !=2 && dificuldade!=3){
            dificuldade = Number(window.prompt(`${nome} escolha o nível de dificuldade do jogo digitando o número correspondente: Fácil - 1 ; Médio - 2 ; Difícil - 3 ................. Caso queira sair digite o número 0`))
            if(isNaN(dificuldade)){
                window.alert(`${nome} você precisa digitar um número!`)
                dificuldade = Number(window.prompt(`${nome} escolha o nível de dificuldade do jogo digitando o número correspondente: Fácil - 1 ; Médio - 2 ; Difícil - 3 ................. Caso queira sair digite o número 0`))
            }

        }
        var conteiner_pai = document.querySelector('div.pai')
        var conteiner_acabou_jogo = document.querySelector('div.acabou-jogo')
        conteiner_acabou_jogo.innerHTML = `${nome} você decidiu sair do jogo. O jogo acabou para você!`
        var imagem = document.querySelector('img.dinheiro')
        if (dificuldade === 0){
            conteiner_pai.style.display = 'none'
            conteiner_acabou_jogo.style.display = 'block'
            
        }
        else if(dificuldade === 1){
            imagem.style.height = 250 + "px"
            imagem.style.width = 250 + "px"
        }
        else if(dificuldade === 2){
            imagem.style.height = 150 + "px"
            imagem.style.width = 150 + "px"
        }
        else if (dificuldade === 3){
            imagem.style.height = 70 + "px"
            imagem.style.width = 70 + "px"
        }
        
        var dinheiro = document.querySelector("img.dinheiro");
        dinheiro.addEventListener("mouseover",function(){   var largura = dinheiro.offsetWidth
            var altura = dinheiro.offsetHeight
            var x = Math.random()*(conteiner_pai.clientWidth - largura)
            var y = Math.random()*(conteiner_pai.clientHeight - altura)

            dinheiro.style.left = x + "px"
            dinheiro.style.top = y + "px"
        })
        var saldo = 0
        dinheiro.addEventListener("click", function(){
            saldo +=100
            const recompensa = 100
            
            window.alert(`Parabéns ${nome}! Você ganhou ${recompensa}. Seu saldo atual é: ${saldo.toLocaleString('pt-BR',{style:'currency', currency:'BRL'})}`)
        })