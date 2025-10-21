import styled from 'styled-components';
import {Link} from "react-router";

const FooterWrapper = styled.footer`
    background-color: #f4dbe3;
`

export default function Footer() {
    return (
        <FooterWrapper>
            <p>All Rights Reserved by Jocelyn Mao <Link to="/credits">Credits</Link> &#169;</p>
        </FooterWrapper>
    );
}