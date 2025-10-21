import styled from "styled-components";

const HeaderWrapper = styled.header`
    background-color: #f4dbe3;
    text-align: left;
    display: flex;
    flex-direction: column;
    color: #722d2c;
    padding: 10px;
    
    @media screen and (max-width: 750px) {
        text-align: center;
    }
`;

export default function Header() {
    return (
        <HeaderWrapper>
            <h1>JOCELYN MAO</h1>
            <p>A website showcasing my accomplishments</p>
        </HeaderWrapper>
    );
}