import {Main, StyledSection, StyledList, StyledLocation} from "./Education";

export default function Leadership() {
    return (
        <StyledSection>
            <Main>
                <h2>Leadership</h2>
                <StyledList>
                    <li>Co-President | <StyledLocation>Spoon University, Boston University</StyledLocation></li>
                    <li>Jan 2024 - Present</li>
                </StyledList>
                <StyledList>
                    <li>Vice President | <StyledLocation>Women in Computer Science, Boston University</StyledLocation></li>
                    <li>Aug 2024 - Present</li>
                </StyledList>
                <StyledList>
                    <li>Program Facilitator | <StyledLocation>Girls Who Code, Boston University</StyledLocation></li>
                    <li>Oct - Nov 2024, Mar - Apr 2025</li>
                </StyledList>
            </Main>
        </StyledSection>
    )
}