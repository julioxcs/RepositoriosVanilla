document.addEventListener('DOMContentLoaded', () => {
    const titulo = document.querySelector('.titulo')
    const subtitulo = document.querySelector('.subtitulo')
    const bio = document.querySelector('#bio')

    const fechData = async () => {
        const responseUser = fetch('https://api.github.com/users/xcsjulio')
        const dataUser = responseUser.json()
       const fetchRepos = await fetch('https://api.github.com/users/xcsjulio/repos')
         const dataRepos = await fetchRepos.json()
         console.log(dataRepos)


    }  

    fechData()
    
})

