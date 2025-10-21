import {Link} from "react-router";
import styled from "styled-components";
import myImage from "../../assets/me2copy.jpeg";

const Main = styled.main`
    height: 100vh;
    width: 70%;
    margin: 0 auto;

    @media screen and (max-width: 750px) {
        width: 100%;
        h2 {
            text-align: center;
        }
    }
`;

const HomeSection = styled.div`
    width: 100%;
    display: flex;
    text-align: left;
    background-color: #fff9f7;
    padding: 30px;

    @media screen and (max-width: 750px) {
        flex-direction: column;
        align-items: center;
        padding: 20px;
    }
`;

const StyledImage = styled.img`
    margin: 50px 40px 40px 10px;
    max-height: 200px;
    max-width: 200px;
`;

const Intro = styled.div`
    margin-top: 20px;
    margin-bottom: 20px;
`;

const StyledLink = styled(Link)`
    font-style: italic;
`;

export default function Home() {
    return (
        <HomeSection>
            <StyledImage src={myImage} alt="Jocelyn Mao" width={300}/>
            <Main>
                <h2>Home</h2>
                    <Intro>
                        <p>My name is Jocelyn Mao, and I am a junior undergraduate student
                            at Boston University, majoring in Media Science and minoring in
                            Computer Science. I am particularly interested in web interfaces
                            and human-computer interaction, which gives me the chance to
                            empower individuals through digital experiences.</p>
                    </Intro>

                    <div id="welcome">

                        <p>Welcome to my website. Here you will find my <StyledLink
                            to={"/education"}>Education</StyledLink> and <StyledLink
                            to="/employment">Employment</StyledLink> history, as well as any other information that
                            might be of interest.</p>
                    </div>
            </Main>
        </HomeSection>
    );
}