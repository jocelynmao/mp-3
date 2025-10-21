import {Link} from "react-router-dom";
import styled from "styled-components";

const NavWrapper = styled.nav`
    background-color: #e6dda4;
    width: 30%;
    display: flex;
    justify-content: center;
    
    @media screen and (max-width: 750px) {
        width: 100%;
    }
`;

const NavList = styled.ul`
    padding-left: 0;
    list-style: none;
    width: 80%;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;

    @media screen and (max-width: 750px) {
        flex-direction: row;
        justify-content: center;
        width: 100%;
        margin: 2px;
    }
`;

const NavItem = styled.li`
    background-color: #f6f7eb;
    padding: 5%;
    margin: 15px;
    width: 95%;
    font-size: calc(14px + .5vw);
    
    @media screen and (max-width: 750px) {
        width: auto;
        margin: 2px;
        padding: 4px 8px;
        font-size: calc(12px + .5vw);
    }
`;

const NavLink = styled(Link)`
    text-decoration: none;
    color: #272727;
`;

export default function Nav() {
    return (
        <NavWrapper>
            <NavList>
                <NavItem>
                        <NavLink to={`/`}>Home</NavLink>
                </NavItem>
                <NavItem>
                    <NavLink to={`/education`}>Education</NavLink>
                </NavItem>
                <NavItem>
                    <NavLink to={`/employment`}>Employment</NavLink>
                </NavItem>
                <NavItem>
                    <NavLink to={`/leadership`}>Leadership</NavLink>
                </NavItem>
                <NavItem>
                    <NavLink to={`/projects`}>Projects</NavLink>
                </NavItem>
                <NavItem>
                    <NavLink to={`/references`}>References</NavLink>
                </NavItem>
            </NavList>
        </NavWrapper>
    );
}