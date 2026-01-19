    const StarryNight = {
        image: './image/starrynight.jpg',
        description: '«Звездная ночь», Винсент Ван Гог',
        year: '1889 y.'
    }

        const PersistenceOfMemory = {
        image: './image/persistenceofmemory.jpg',
        description: '«Постоянство памяти», Сальвадор Дали. Находится в Нью-Йоркском музее современного искусства',
        year: '1934 y.'
    }


            const girlWithAPearlEarring = {
        image: './image/girlwithapearlearring.jpg',
        description: '««Девушка с жемчужной сережкой», Ян Вермеер',
        year: '1665 y.'
    }

    const styleImg={
    width:'200px',
    height:'300px'
    
}

const styleObj = {
    color:'black',
    background: 'linear-gradient(#4754ff, #bbc1ff)',
    display: 'flex',
    gap: '44px',
    justifyContent: 'center',
    borderRadius: '33px'


    
}

const styleCard = {
    textAlign: 'center',
    marginTop: '33px'
}

const styleP = {
    width: '203px'
}



const div = document.getElementById("app");

const root = ReactDOM.createRoot(div);

root.render (
    <div style={styleObj}>
    <div style={styleCard}>
        <img src={StarryNight.image} style={styleImg}/>
                <p style={styleP}>{StarryNight.description}</p> 
                <p>{StarryNight.year}</p>
    </div>
        <div style={styleCard}>
        <img src={PersistenceOfMemory.image} style={styleImg}/>
         <p style={styleP}>{PersistenceOfMemory.description}</p> 
                         <p>{PersistenceOfMemory.year}</p>
    </div>
    <div style={styleCard}>
        <img src={girlWithAPearlEarring.image} style={styleImg}/>
         <p style={styleP}>{girlWithAPearlEarring.description}</p> 
         <p>{PersistenceOfMemory.year}</p>
    </div>
    </div>
);