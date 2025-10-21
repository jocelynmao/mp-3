import styled from "styled-components";

const ReferencesSection = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column;
    text-align: left;
    background-color: #fff9f7;
    padding: 30px;
    align-items: center;

    @media screen and (max-width: 750px) {
        padding: 20px;
    }
`;

const Main = styled.main`
    height: 100vh;
    width: 100%;
    margin: 0 auto;
    
    h2 {
        text-align: center;
        margin-bottom: 20px;
    }
    
    h3 {
        text-align: left;
        margin-top: 30px;
    }

    h4 {
        margin-top: 10px;
    }
`;

const StyledSection = styled.div`
    display: flex;
    flex-direction: column;
    margin-top: 10px;
`;

const StyledRow = styled.div`
    display: flex;
    flex-direction: row;
    border-bottom: 2px solid #fff9f7;
`;

const Header = styled.header`
    flex: 1;
    padding: 5px 10px;
`;

const Cell = styled.div `
    flex: 1;
    padding: 5px 10px;
    border-left: 2px solid #204165;
`;

export default function References() {
    return (
        <ReferencesSection>
        <Main>
            <h2>References</h2>
            <h3>Professional</h3>
            <StyledSection>
                <StyledRow>
                    <Header><h4>Name</h4></Header>
                    <Header><h4>Position</h4></Header>
                    <Header><h4>Contact</h4></Header>
                </StyledRow>

                <StyledRow>
                    <Cell>Jesus Torres</Cell>
                    <Cell>Union Court Food Service Supervisor</Cell>
                    <Cell>torres-jesus@aramark.com</Cell>
                </StyledRow>

                <StyledRow>
                    <Cell>Bruno Yin</Cell>
                    <Cell>GSU Food Court Starbucks Student Manager</Cell>
                    <Cell>yjj0321@bu.edu</Cell>
                </StyledRow>
            </StyledSection>

            <h3>Personal</h3>
            <StyledSection>
                <StyledRow>
                    <Header><h4>Name</h4></Header>
                    <Header><h4>Relation</h4></Header>
                    <Header><h4>Contact</h4></Header>
                </StyledRow>

                <StyledRow>
                    <Cell>Weiming Mao</Cell>
                    <Cell>Dad</Cell>
                    <Cell>weimingmao@yahoo.com</Cell>
                </StyledRow>

                <StyledRow>
                    <Cell>Shyanne Zhang</Cell>
                    <Cell>Mom</Cell>
                    <Cell>zhangazure@yahoo.com</Cell>
                </StyledRow>
            </StyledSection>
        </Main>
        </ReferencesSection>
    );
}