import Card from "./Card"


const About = () => {
    return (
        <div id="about">
            <Card 
                imageSrc={'./images/Picture2.png'} 
                title={'A type Of Ai'} 
                description={'Can Slove Problem'} 
                price={'10070000'}
            />
            <Card 
                imageSrc={'./images/Picture3.png'}
                title={'A type Of Ai'}
                price={'12344565'}
                description={'Can Slove Problem'}
            />
            <Card 
                imageSrc={'./images/Picture4.png'}
                title={'A type Of Ai'}
                price={'2345678'}
                description={'Can Slove Problem'}
            />
        </div>
       
    )
}
export default About
