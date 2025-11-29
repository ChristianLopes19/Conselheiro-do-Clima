function verificarClima() {
    let cp = window.document.getElementById('campoClima')
    let reco = window.document.getElementById('recomendacao')
    let clima = cp.value.trim().toLowerCase()
    const climasv = ['sol', 'chuva', 'nublado', 'frio', 'neve'];

if (clima == '') {
    window.alert ('Por Favor, digite uma condição climática!')
    return
}
else if (clima.length <3) {
    
    window.alert('Por Favor, digite um clima valido')
    return
}

else if (clima == 'sol') {
    reco.innerHTML = ("Dia ótimo para praia ou parque! Não esqueça o protetor solar. ☀️")

} else if (clima == 'chuva') {
    reco.innerHTML = ("Perfeito para um filme e pipoca. Se for sair, leve um guarda-chuva! ☔️")
}
 else if (clima == 'frio') {
    reco.innerHTML = ("Pegue um casaco e uma bebida quente. ☕️")
}
 else if (climasv.includes(clima)) {
    reco.innerHTML = ("O tempo está instável, bom para atividades internas.")
}
else {
    reco.innerHTML = (`"${clima}" não é uma condição climática que eu conheço`)
}
}
