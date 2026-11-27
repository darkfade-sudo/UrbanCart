
function About(){



    //Internal Css

    const headingStyles ={
        color : "red",
        fontSize : "30px",
        fontWeight : "bold"
    }

    const paragraphStyles = {
        fontStyle : "italic"
    }

    const imageStyles = {
        width : "400px",
        height : "200px",
        borderRadius : "10px"

    }

    

    return(
        <div>

            <h1 style={headingStyles}>About UrbanCart!</h1>
            <p style={paragraphStyles}>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus tempore, deserunt accusantium, vitae mollitia, architecto omnis quam rerum nulla magni blanditiis autem odio amet placeat doloribus expedita dolores obcaecati. Labore!
            Quasi sapiente, ullam perferendis reprehenderit obcaecati numquam, voluptatem dolorem maiores iure itaque magnam! Deleniti iusto omnis ducimus molestias consequatur laudantium quo laboriosam nihil aspernatur maxime sequi, ipsam delectus dolor at.</p>


            <img src="images/car3.png" alt="" style={imageStyles} />

            
        





        </div>





    );








}
export default About;