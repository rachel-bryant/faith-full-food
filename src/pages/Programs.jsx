import '../styles.css';
import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import Project from '../components/Project.jsx';
import Person from '../components/Person.jsx';
import Video from '../components/Video.jsx';

function Programs() {
    const book_images = ["cover.png", "1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg", "10.jpg"];
    const [page, setPage] = useState(0);

    function flipPage() {
        setPage((page + 1) % book_images.length);
    }

    const gallery_media = ["images/programs/gallery/1.jpeg", "images/programs/gallery/2.jpg", "images/programs/gallery/3.jpg", "images/programs/gallery/4.jpg", "images/programs/gallery/5.jpg", "images/programs/gallery/6.jpg", "images/programs/gallery/7.jpg", "images/programs/gallery/8.jpg", "images/programs/gallery/9.jpg", "images/programs/gallery/10.jpg", "images/programs/gallery/11.jpg", "images/programs/gallery/12.jpg", "images/programs/gallery/13.jpg", "images/programs/gallery/14.jpg", "images/programs/gallery/15.jpg"];
    const [media, setMedia] = useState(0);

    useEffect(() => {
        book_images.forEach((image) => {
            const img = new Image();
            img.src = `/images/programs/book/${image}`;
        });

        gallery_media.forEach((image) => {
            const img = new Image();
            img.src = `/images/programs/gallery/${image.split('/').pop()}`;
        });
    }, []);

    function next(){
        setMedia((media + 1) % gallery_media.length);
    }

    function prev(){
        setMedia((media - 1 + gallery_media.length) % gallery_media.length);
    }

    return (
        <>
        <Navbar />
        <span id="top"></span>
        <h1 className="programs-header">Programs</h1>
        {/* collective narrative project */}
        <img id="cnp" className="programs-img" src={`images/programs/CNP.png`} />
        <Project title="Collective Narrative Project" desc="The Collective Narrative Project is FaithFull Food’s podcast and a dynamic reminder that we all have a role to play in the story of the future of our planet. From faith to profession, from childhood to now, we meet various stakeholders with the FaithFull Food movement and get to know how faith and food connect within each of us to grow our part of the story of now. Check our our latest episode here and check out our library for other episodes!"/>
        <h1 className="programs-subheader">CNP People</h1>
        <div className="people-section">
            <Person id="jon" photo={`images/headshots/Jon.jpg`} name="Jon Shockness" description="Jon Shockness is a creative artist known by the names Neon Wolf and Kid Astronaut. He is also the founder of GARDEN, a mobile food pantry focused on advancing food justice by delivering food directly to places where people already gather." podcast={`audio/jon_podcast.mp3`} podcast2={`audio/jon_podcast_2.mp3`} className="orange-person"/>
            <Person id="bethany" photo={`images/headshots/Bethany.png`} name="Bethany Hader Crabbs" description="Bethany Hader Crabbs serves as the Director of Care and Children's Ministry at University Park United Methodist Church. Passionate about spiritual formation and caring for others, she has dedicated her ministry to helping people grow in faith and connection." podcast={`audio/bethany_podcast.mp3`} className="orange-person"/>
            <Person photo={`images/headshots/Nate.png`} name="Nate Preisinger" description="Nate Preisinger is a pastor at Bethany Lutheran Church and serves on the board. He also played a key role in creating the Bethany Lutheran podcast studio, helping expand opportunities for meaningful conversations." podcast={`audio/nate_podcast.mp3`} podcast2={`audio/nate_podcast_2.mp3`} className="orange-person"/>
            <Person photo={`images/headshots/Epignosis.jpg`} name="Epignosis" description="Epignosis is a graduate student in the Health Informatics program at the University of Denver and originally from Ghana in West Africa. His work and studies explore the ways technology can improve healthcare systems and outcomes." podcast={`audio/epignosis_podcast.mp3`} podcast2={`audio/epignosis_podcast_2.mp3`} className="orange-person"/>
            <Person id="embra" photo={`images/headshots/Embra.png`} name="Embra Daylie" description="Embra Daylie has been a member of University Park United Methodist Church for more than two decades and has long been committed to strengthening communities through food and service. Inspired by his work with Agape and alongside Carolyn Tarr, he helped launch a community grow program that fostered connection and shared purpose. Today, he co-leads FaithFull Food, continuing to cultivate partnerships that nourish both people and neighborhoods." podcast={`audio/embra_podcast.mp3`} className="orange-person"/>
            <Person id="natef" photo={`images/headshots/NateF.png`} name="Nate Flory" description="Denver Public Library - Central Library - Community Resources Supervisor. Join us this week as we explore the resource center of the Central Library in downtown Denver. Nate, walks us through the various ways we can learn about and get involved with the important work that they do." podcast={`audio/natef_podcast.mp3`} className="orange-person"></Person>
        </div>
        {/* DO FOOD */}
        <img id="do-food" src={`${import.meta.env.BASE_URL}images/programs/do-food.png`} className="programs-img do-food" />
        <Project title="Do Food" desc="Do Food is FaithFull Food’s campus ministry program brand. We walk alongside churches and organizations that are campus adjacent to seed and grow new ministry that grows faith and fellowship by doing food. By rebranding, we support church’s abilities to grow faith in action with, by and for young people. "/>
        {/* gallery */}
        <div id="do-food-gallery">
            <img key={media} className="gallery-media" src={`${import.meta.env.BASE_URL}` + gallery_media[media]} />
            <button className="gallery-btn next" onClick={next}>&gt;</button>
            <button className="gallery-btn prev" onClick={prev}>&lt;</button>
        </div>
        {/* CORNERSTONE CONVERSIONS */}
        <img id="cornerstone" src={`${import.meta.env.BASE_URL}images/programs/book/cover.png`} className="programs-img" />
        <Project title="Cornerstone Conversions" desc={
            <>Through our Food Forest work at the Newport Street Retreat, we’ve learned that transforming church corners into living cornerstones is a vibrant and dynamic way to invite the surrounding community into the food work within. If you’re interested in advisement, committee facilitation or project management of a conversion, please reach out to &nbsp;
            <a className="programs-email" href="mailto:info@FaithFull.Food">info@FaithFull.Food</a> 
            </>} />
        {/* book */}
        <div id="book-wrapper">
            <img id="rings" src={`images/programs/book/rings.png`}></img>
            <div onClick={flipPage} id="programs-book">
                <img key={page} className="book-page" src={`images/programs/book/` + book_images[page]} />
            </div>
        </div>
        {/* HYDROPONICS */}
        {/* <img id="hydroponics" src="../images/programs/" className="programs-img" /> */}
        <section id="hydroponics" />
        <Project title="Hydroponics" desc={<>
            <p>We are learning an indoor grow project at University Park UMC. The first of its kind, this project aspires to connect disparate yet proximal communities within the building to provide year-round produce for our neighbors in need. Please reach out if you are interested in learning more, or if your church would like to join our first cohort of hydroponic churches, launching in early 2027.</p>
            <Video className2="hydro-video" className="orange-video" videoSrc={`images/thumbnails/hydroponics.png`} video="https://drive.google.com/file/d/1HD1Iz2vJ3hW5oZTpMfXK9Z1f7Oh4S6Vb/preview" />
        </>}/>
        {/* GROWING CHURCH CULTURE */}
        {/* <img id="culture" src="../images/programs/" className="programs-img" /> */}
        <section id="culture" />
        <Project title="Growing Church Culture" desc="In order to bridge generational divides and divides between those within and outside of church spaces, FaithFull Food is creating a series of workshops, courses and retreats to help prepare churches to integrate and manage new projects. These courses face church committees and congregants who are hungry for vitality, yet struggle with attracting and integrating new ideas and ways of doing within their congregations. We will be launching the pilot of this work in early 2027. Please reach out if you are interested in participating. " />
        {/* FOODES */}
        <section id="foodes" />
        <Project title="FoodEs" desc={<>
            <p>We love food and we know the best food comes from recipes and people that are often locked out of participation in the food industry. Because we know good food, we've created a program that works with Food Entrepreneurs (FoodEs) from around the world who cook with love and seek places to share and distribute what they've made. Come back soon to catch some of our featured entrepreneurs and where to find them.</p>
            <p>Are you interested in learning more about our Food Entrepreneurs? Please reach out to &nbsp;
            <a className="programs-email" href="mailto:Carolyn@faithfull.food">Carolyn@faithfull.food</a></p>
            <video id="foodes-video" src="video/foodes.mp4" controls />
        </>} />
        <Footer />
        </>
    )
}

export default Programs;