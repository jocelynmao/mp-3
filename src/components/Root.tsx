import Footer from "./Footer.tsx";
import Header from "./Header";
import Nav from "./Nav";
import {Route, Routes} from "react-router";
import Home from "./mains/Home.tsx";
import Education from "./mains/Education.tsx";
import References from "./mains/References.tsx";
import Employment from "./mains/Employment.tsx";
import Projects from "./mains/Projects.tsx";
import Leadership from "./mains/Leadership.tsx";
import styled from "styled-components";

const SiteContainer = styled.div`
    padding: 0;
    color: #204165;
    margin: 10px;
    display: block;
`;

const PageWrapper = styled.div`
    width: 80vw;
    margin: 0 auto;
    text-align: center;
    
    @media screen and (max-width: 750px) {
        width: 100%;
        margin: 0;
    }
`;

const Container = styled.div`
    display: flex;
    flex-direction: row;
    width: 100%;
    
    @media screen and (max-width: 750px) {
        flex-direction: column;
        width: 100%;
    }
`;

export default function Root() {
    return (
        <>
            <SiteContainer>
            <PageWrapper>
                <Header/>
                <Container>
                    <Nav/>
                    <Routes>
                        <Route path={`/`} element={<Home/>}/>
                        <Route path={`/education`} element={<Education/>}/>
                        <Route path={`/references`} element={<References/>}/>
                        <Route path={`/employment`} element={<Employment/>}/>
                        <Route path={`/projects`} element={<Projects/>}/>
                        <Route path={`/leadership`} element={<Leadership/>}/>
                        <Route path={`/credits`} element={<Home/>}/>
                    </Routes>
                </Container>
                <Footer/>
            </PageWrapper>
            </SiteContainer>
        </>
    );
}