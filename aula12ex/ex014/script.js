function carregar(){
    var msg = window.document.getElementById('msg')
    var img = window.document.getElementById('imagem')

    var data = new Date()
    //var hora = data.getHours()
    var hora= 19
    msg.innerHTML = `Agora sao ${hora} horas.`

    if (hora>= 0 && hora < 12){
        img.src='mañana.jpg'
        document.body.style.background = '#e2cd9f'
    }else if (hora>= 12 && hora <18){
        img.src='tarde.jpg'
        document.body.style.background = '#855a21ff' 
    }else{
        img.src='noche.jpg'
        document.body.style.background = '#2a2a3bff'
    }
}
