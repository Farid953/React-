import Card from "./Card"
const Aside = () => {
    return (
       <div id="Aside">
            <Card 
                imageSrc={'./images/Picture2.png'} 
                title={'A type Of Ai'} 
                description={'Can Slove Problem'} 
                price={'1000000'}
            />
            <Card 
                imageSrc={'./images/Picture3.png'}
                title={'A type Of Ai'}
                price={'10000'}
                description={'A type Of Ai'}
            />
            <Card 
                imageSrc={'./images/Picture4.png'}
                title={'A type Of Ai'}
                price={'20000'}
                description={'Can Slove Problem'}
            />
        </div>
      
    )
}
export default Aside

