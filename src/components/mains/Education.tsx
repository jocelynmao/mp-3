import styled from "styled-components";

export const StyledSection = styled.div`
    width: 100%;
    display: flex;
    text-align: left;
    flex-direction: column;
    background-color: #fff9f7;
    padding: 30px;

    @media screen and (max-width: 750px) {
        align-items: center;
        padding: 20px;
    }
`;

export const Main = styled.main`
    height: 100vh;
    width: 100%;
    margin: 0 auto;
    
    h2 {
        text-align: center;
        margin-bottom: 20px;
    }
`;

export const StyledList = styled.ul`
    padding: 10px;
    list-style: none;
    width: 80%;
    margin: 20px auto;
    display: flex;
    flex-direction: column;
    font-weight: bold;

    border-left: 2px solid #204165;
    text-align: left;
`;

export const StyledLocation = styled.a`
    font-style: italic;
    text-decoration: underline;
`;

export default function Education() {
    return (
        <StyledSection>
        <Main>
            <h2>Education</h2>
            <StyledList>
                <li>B.S. in Media Science | <StyledLocation>College of Communication, Boston University</StyledLocation></li>
                <li>Expected May 2027</li>
            </StyledList>
            <StyledList>
                <li>Diploma | <StyledLocation>Emmaus High School</StyledLocation></li>
                <li>June 2023</li>
            </StyledList>
        </Main>
        </StyledSection>
    )
}